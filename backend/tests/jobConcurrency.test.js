
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const sqlite3 = require('sqlite3').verbose();

const root = fs.mkdtempSync(
  path.join(os.tmpdir(), 'sba-job-concurrency-')
);

let privateDb;
let jobsDb;
let hrDb;
let passed = 0;

function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (error) {
      if (error) return reject(error);
      resolve(this.changes);
    });
  });
}

function all(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) return reject(error);
      resolve(rows);
    });
  });
}

function close(db) {
  if (!db) return Promise.resolve();

  return new Promise((resolve, reject) => {
    db.close(error => {
      if (error) return reject(error);
      resolve();
    });
  });
}

function pass(message) {
  passed++;
  console.log(`PASS ${passed}: ${message}`);
}

const delay = ms => new Promise(
  resolve => setTimeout(resolve, ms)
);

async function main() {
  try {
    const dataDir = path.join(root, 'data');
    const servicesDir = path.join(root, 'services');

    fs.mkdirSync(dataDir);
    fs.mkdirSync(servicesDir);

    fs.symlinkSync(
      path.resolve(__dirname, '../node_modules'),
      path.join(root, 'node_modules'),
      'junction'
    );

    const servicePath = path.join(
      servicesDir,
      'jobApplicationService.js'
    );

    fs.copyFileSync(
      path.resolve(
        __dirname,
        '../services/jobApplicationService.js'
      ),
      servicePath
    );

    privateDb = new sqlite3.Database(
      path.join(dataDir, 'sba.db')
    );

    jobsDb = new sqlite3.Database(
      path.join(dataDir, 'sba_jobs.db')
    );

    hrDb = new sqlite3.Database(
      path.join(dataDir, 'sba_jobs.db')
    );

    for (const db of [privateDb, jobsDb, hrDb]) {
      await run(db, 'PRAGMA busy_timeout = 5000');
    }

    await run(privateDb, `
      CREATE TABLE job_applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id TEXT NOT NULL,
        job_slug TEXT NOT NULL,
        job_title TEXT NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        current_location TEXT NOT NULL,
        years_of_experience TEXT NOT NULL,
        linkedin_url TEXT NOT NULL,
        cover_note TEXT,
        consent INTEGER NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        expires_at TEXT DEFAULT (
          datetime('now', '+90 days')
        )
      )
    `);

    await run(jobsDb, `
      CREATE TABLE job_posts (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL,
        title TEXT NOT NULL,
        openings INTEGER NOT NULL,
        status TEXT NOT NULL
      )
    `);

    await run(jobsDb, `
      INSERT INTO job_posts
      VALUES (
        'qa-job',
        'qa-job',
        'QA Vacancy',
        2,
        'Open'
      )
    `);

    const { saveJobApplication } = require(servicePath);

    const applicant = {
      jobId: 'qa-job',
      jobSlug: 'qa-job',
      fullName: 'Concurrency Test',
      email: 'concurrency@example.com',
      mobile: '5555555555',
      currentLocation: 'Chennai',
      yearsOfExperience: 'Fresher',
      linkedinUrl: 'https://www.linkedin.com/in/qa-test',
      coverNote: 'Temporary test'
    };

    pass('Isolated temporary databases initialized');

    // Scenario 1: HR holds the write lock and closes first.

    await run(hrDb, 'BEGIN IMMEDIATE');

    await run(hrDb, `
      UPDATE job_posts
      SET status = 'Closed'
      WHERE id = 'qa-job'
    `);

    let settled = false;

    const pending = saveJobApplication(applicant).then(
      value => {
        settled = true;
        return { value };
      },
      error => {
        settled = true;
        return { error };
      }
    );

    try {
      await delay(250);

      assert.equal(settled, false);

      pass('Application remains pending during HR transaction');

      await run(hrDb, 'COMMIT');

    } catch (error) {
      await run(hrDb, 'ROLLBACK').catch(() => {});
      await pending;
      throw error;
    }

    const closedFirst = await pending;

    if (closedFirst.error) throw closedFirst.error;

    assert.equal(closedFirst.value, false);

    pass('Application rejected after HR closure commits');

    let rows = await all(
      privateDb,
      'SELECT * FROM job_applications'
    );

    assert.equal(rows.length, 0);

    pass('Rejected application created no private record');

    // Scenario 2: Application commits before HR closure.

    await run(jobsDb, `
      UPDATE job_posts
      SET status = 'Open'
      WHERE id = 'qa-job'
    `);

    assert.equal(
      await saveJobApplication(applicant),
      true
    );

    pass('Application accepted while vacancy is open');

    await run(hrDb, `
      UPDATE job_posts
      SET status = 'Closed'
      WHERE id = 'qa-job'
    `);

    rows = await all(
      privateDb,
      'SELECT * FROM job_applications'
    );

    assert.equal(rows.length, 1);
    assert.equal(rows[0].job_title, 'QA Vacancy');

    pass('Committed application preserved after HR closure');

    // Scenario 3: Simultaneous submission and closure.

    await run(jobsDb, `
      UPDATE job_posts
      SET status = 'Open'
      WHERE id = 'qa-job'
    `);

    const raceApplicant = {
      ...applicant,
      email: 'race@example.com'
    };

    const [accepted] = await Promise.all([
      saveJobApplication(raceApplicant),
      run(hrDb, `
        UPDATE job_posts
        SET status = 'Closed'
        WHERE id = 'qa-job'
      `)
    ]);

    const raceRows = await all(
      privateDb,
      'SELECT * FROM job_applications WHERE email = ?',
      [raceApplicant.email]
    );

    assert.equal(
      raceRows.length,
      accepted ? 1 : 0
    );

    pass('Concurrent submission result matches stored records');

    console.log(
      'Concurrent application outcome:',
      accepted ? 'Accepted' : 'Rejected'
    );

    const [vacancy] = await all(
      jobsDb,
      "SELECT * FROM job_posts WHERE id = 'qa-job'"
    );

    assert.equal(vacancy.status, 'Closed');
    assert.equal(vacancy.openings, 2);

    pass('Final vacancy status and openings are consistent');

    assert.equal(
      await saveJobApplication({
        ...applicant,
        email: 'after-closure@example.com'
      }),
      false
    );

    pass('Subsequent application to closed vacancy rejected');

    const original = await all(
      privateDb,
      'SELECT * FROM job_applications WHERE email = ?',
      [applicant.email]
    );

    assert.equal(original.length, 1);

    pass('Previously accepted application remains intact');

    const invalidRetention = await all(privateDb, `
      SELECT id FROM job_applications
      WHERE ABS(
        julianday(expires_at) -
        julianday(created_at) - 90
      ) > 0.00001
    `);

    assert.equal(invalidRetention.length, 0);

    pass('90-day retention verified in test records');

  } finally {
    await Promise.all([
      close(privateDb),
      close(jobsDb),
      close(hrDb)
    ]);

    fs.rmSync(root, {
      recursive: true,
      force: true
    });

    assert.equal(fs.existsSync(root), false);

    pass('Temporary databases and test files removed');
  }

  console.log('\n==============================');
  console.log(`TOTAL PASSED: ${passed}/12`);
  console.log('TEST SUITE: PASSED');
  console.log('==============================');
}

main().catch(error => {
  console.error('TEST SUITE: FAILED');
  console.error(error);
  process.exitCode = 1;
});
