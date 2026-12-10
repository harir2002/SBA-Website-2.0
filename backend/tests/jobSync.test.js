const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '../..');

const temp = fs.mkdtempSync(
  path.join(os.tmpdir(), 'sba-job-sync-')
);

let passed = 0;
let jobsDb;

function pass(message) {
  passed++;
  console.log(`PASS ${passed}: ${message}`);
}

function copy(relative) {
  const destination = path.join(temp, relative);

  fs.mkdirSync(path.dirname(destination), {
    recursive: true
  });

  fs.copyFileSync(
    path.join(root, relative),
    destination
  );
}

function writeSource(jobs) {
  fs.writeFileSync(
    path.join(temp, 'frontend/src/data/careers/jobs.js'),
    `export const JOBS = ${JSON.stringify(jobs, null, 2)};`
  );
}

function sync(expectFailure = false) {
  const result = spawnSync(
    process.execPath,
    [path.join(
      temp,
      'backend/services/jobSyncService.js'
    )],
    { encoding: 'utf8', timeout: 30000 }
  );

  if (result.error) throw result.error;

  if (expectFailure) {
    assert.notEqual(result.status, 0);
  } else {
    assert.equal(
      result.status,
      0,
      result.stderr || result.stdout
    );
  }

  return result;
}

async function main() {
  try {
    copy('backend/config/jobsDatabase.js');
    copy('backend/services/jobSyncService.js');
    copy('frontend/src/data/careers/jobs.js');

    fs.writeFileSync(
      path.join(temp, 'frontend/package.json'),
      JSON.stringify({ type: 'module' })
    );

    fs.writeFileSync(
      path.join(temp, 'backend/package.json'),
      JSON.stringify({ type: 'commonjs' })
    );

    fs.symlinkSync(
      path.join(root, 'backend/node_modules'),
      path.join(temp, 'backend/node_modules'),
      'junction'
    );

    const { JOBS } = await import(
      pathToFileURL(
        path.join(root, 'frontend/src/data/careers/jobs.js')
      ).href
    );

    const source = structuredClone(JOBS);

    const config = require(
      path.join(temp, 'backend/config/jobsDatabase.js')
    );

    jobsDb = config.jobsDb;

    const { run, all } = config;

    await config.initializeJobsDatabase();

    async function getJob(id) {
      const [job] = await all(
        'SELECT * FROM job_posts WHERE id = ?',
        [id]
      );

      return job;
    }

    const first = source[0];
    const second = source[1];

    sync();

    let rows = await all('SELECT * FROM job_posts');

    assert.equal(rows.length, 5);

    assert.equal(
      rows.reduce((n, j) => n + j.openings, 0),
      8
    );

    pass('Initial migration: five jobs, eight openings');

    const snapshots = await all(
      'SELECT * FROM job_source_snapshots'
    );

    assert.equal(snapshots.length, 5);

    pass('Source snapshots created for all jobs');

    sync();

    rows = await all('SELECT * FROM job_posts');

    assert.equal(rows.length, 5);
    assert.ok(rows.every(j => j.version === 1));

    pass('Repeated synchronization creates no duplicates');

    first.openings += 1;

    writeSource(source);
    sync();

    assert.equal(
      (await getJob(first.id)).openings,
      first.openings
    );

    pass('Source opening changes reflected in database');

    const hrTitle = first.title + ' - HR Updated';

    await run(`
      UPDATE job_posts
      SET title = ?, version = version + 1
      WHERE id = ?
    `, [hrTitle, first.id]);

    sync();

    assert.equal(
      (await getJob(first.id)).title,
      hrTitle
    );

    pass('Unchanged source preserves HR modifications');

    first.summary += ' Source summary update.';

    writeSource(source);
    sync();

    let job = await getJob(first.id);

    assert.equal(job.title, hrTitle);
    assert.equal(job.summary, first.summary);

    pass('Different-field changes merge correctly');

    const originalTitle = first.title;

    first.title += ' - Source Updated';

    writeSource(source);

    const conflict = sync(true);

    assert.match(
      conflict.stderr,
      /Synchronization conflict/
    );

    assert.equal(
      (await getJob(first.id)).title,
      hrTitle
    );

    pass('Same-field conflict detected without overwrite');

    first.title = originalTitle;

    second.title += ' - HR Updated';

    await run(`
      UPDATE job_posts
      SET title = ?, version = version + 1
      WHERE id = ?
    `, [second.title, second.id]);

    const before = await getJob(first.id);

    first.openings += 1;

    const secondHrTitle = second.title;

    second.title += ' - Conflicting Source';

    writeSource(source);
    sync(true);

    assert.equal(
      (await getJob(first.id)).openings,
      before.openings
    );

    pass('Transaction rolls back earlier updates on conflict');

    second.title = secondHrTitle;

    writeSource(source);
    sync();

    assert.equal(
      (await getJob(second.id)).title,
      secondHrTitle
    );

    pass('Matching HR and source values synchronize');

    const newJob = {
      ...structuredClone(first),
      id: 'qa-source-job',
      slug: 'qa-source-job',
      title: 'QA Source Job'
    };

    source.push(newJob);

    writeSource(source);
    sync();

    assert.equal(
      (await getJob(newJob.id)).title,
      newJob.title
    );

    pass('New source job imported successfully');

    await run(`
      UPDATE job_posts
      SET status = 'Closed',
          version = version + 1
      WHERE id = ?
    `, [first.id]);

    sync();

    assert.equal(
      (await getJob(first.id)).status,
      'Closed'
    );

    pass('HR closure preserved during synchronization');

    source.pop();

    writeSource(source);
    sync();

    assert.equal(
      (await getJob(newJob.id)).status,
      'Closed'
    );

    pass('Removed source job closed instead of deleted');

    const columns = await all(
      'PRAGMA table_info(job_posts)'
    );

    const names = columns.map(c => c.name);

    const hrJob = {
      ...(await getJob(first.id)),
      id: 'qa-hr-only-job',
      slug: 'qa-hr-only-job',
      title: 'QA HR Only Job',
      source_managed: 0,
      status: 'Open',
      version: 1
    };

    await run(`
      INSERT INTO job_posts (${names.join(', ')})
      VALUES (${names.map(() => '?').join(', ')})
    `, names.map(name => hrJob[name]));

    sync();

    assert.equal(
      (await getJob(hrJob.id)).status,
      'Open'
    );

    pass('HR-only job preserved during source synchronization');

    writeSource([...source, source[0]]);

    const duplicate = sync(true);

    assert.match(
      duplicate.stderr,
      /Duplicate source job/
    );

    pass('Duplicate source IDs rejected');

    writeSource([]);

    const empty = sync(true);

    assert.match(
      empty.stderr,
      /Empty or invalid source/
    );

    pass('Accidental empty catalogue rejected');

    console.log('\n==============================');
    console.log(`TOTAL PASSED: ${passed}/15`);
    console.log('TOTAL FAILED: 0');
    console.log('==============================');

  } finally {
    if (jobsDb) {
      await new Promise((resolve, reject) => {
        jobsDb.close(error => {
          if (error) reject(error);
          else resolve();
        });
      });
    }

    fs.rmSync(temp, {
      recursive: true,
      force: true
    });

    console.log('Temporary test environment removed.');
  }
}

main().catch(error => {
  console.error('FAIL:', error.message);
  console.error('Passed before failure:', passed);
  process.exitCode = 1;
});