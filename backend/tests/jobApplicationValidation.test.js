
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { db, run, all } = require('../config/database');
const {
  jobsDb,
  run: jobsRun,
  all: jobsAll
} = require('../config/jobsDatabase');

const base = 'http://127.0.0.1:5000/api';
const marker = randomUUID();
const email = `qa-application-${marker}@example.com`;
const testId = `qa-${marker}`;
const testSlug = testId;
const testTitle = `QA Vacancy ${marker}`;

let passed = 0;

function pass(message) {
  passed++;
  console.log(`PASS ${passed}: ${message}`);
}

async function apply(body, expectedStatus) {
  const response = await fetch(`${base}/jobs/apply`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  const data = await response.json();

  assert.equal(
    response.status,
    expectedStatus,
    JSON.stringify(data)
  );

  assert.equal(data.success, expectedStatus === 201);

  return data;
}

async function test() {
  const originalJobs = await jobsAll(`
    SELECT * FROM job_posts ORDER BY id
  `);

  const originalApplications = await all(`
    SELECT id FROM job_applications
    WHERE email != ? ORDER BY id
  `, [email]);

  assert.equal(originalJobs.length, 5);

  await jobsRun(`
    INSERT INTO job_posts (
      id, slug, title, department, openings,
      experience, location, work_mode,
      employment_type, summary,
      responsibilities, preferred_skills,
      education, benefits, recruiter_email,
      status, source_managed
    )
    VALUES (
      ?, ?, ?, 'Technical', 2,
      'Freshers', 'Chennai', 'On-site',
      'Full-time', 'Temporary QA vacancy',
      '["QA responsibility"]', '["QA skill"]',
      'Engineering degree', 'Company policy',
      'qa@example.com', 'Open', 0
    )
  `, [testId, testSlug, testTitle]);

  pass('Temporary vacancy created');

  const application = {
    jobId: testId,
    jobSlug: testSlug,
    jobTitle: testTitle,
    fullName: 'QA Application Test',
    email,
    mobile: '5555555555',
    currentLocation: 'Chennai',
    yearsOfExperience: 'Fresher / Final-Year Student',
    linkedinUrl: 'https://www.linkedin.com/in/qa-test',
    coverNote: 'Temporary validation test',
    consent: true
  };

  await apply(application, 201);
  pass('Valid open vacancy application accepted');

  let records = await all(`
    SELECT * FROM job_applications WHERE email = ?
  `, [email]);

  assert.equal(records.length, 1);
  assert.equal(records[0].job_id, testId);
  assert.equal(records[0].job_slug, testSlug);
  assert.equal(records[0].job_title, testTitle);

  pass('Correct vacancy details stored in private database');

  await apply({
    ...application,
    jobTitle: 'Manipulated Job Title'
  }, 201);

  records = await all(`
    SELECT * FROM job_applications WHERE email = ?
  `, [email]);

  assert.equal(records.length, 2);
  assert.ok(records.every(r => r.job_title === testTitle));

  pass('Manipulated title replaced with database title');

  await apply({
    ...application,
    jobId: 'nonexistent-job',
    jobSlug: 'nonexistent-job'
  }, 409);

  pass('Nonexistent vacancy rejected');

  await apply({
    ...application,
    jobSlug: originalJobs[0].slug
  }, 409);

  pass('Mismatched job ID and slug rejected');

  await jobsRun(`
    UPDATE job_posts SET status = 'Closed'
    WHERE id = ?
  `, [testId]);

  await apply(application, 409);
  pass('Closed vacancy application rejected');

  await jobsRun(`
    UPDATE job_posts SET status = 'Open', openings = 0
    WHERE id = ?
  `, [testId]);

  await apply(application, 409);
  pass('Vacancy with zero openings rejected');

  await jobsRun(`
    UPDATE job_posts SET openings = 2
    WHERE id = ?
  `, [testId]);

  await apply({
    ...application,
    consent: false
  }, 400);

  pass('Application without consent rejected');

  await apply({
    ...application,
    fullName: ''
  }, 400);

  pass('Missing applicant name rejected');

  await apply(application, 201);
  pass('Reopened vacancy accepts applications');

  records = await all(`
    SELECT *,
      ROUND(
        julianday(expires_at) - julianday(created_at)
      ) AS retention_days
    FROM job_applications WHERE email = ?
  `, [email]);

  assert.equal(records.length, 3);

  pass('Rejected requests did not create application records');

  assert.ok(records.every(r => r.retention_days === 90));

  pass('90-day retention verified');

  const vacancies = await jobsAll(`
    SELECT openings FROM job_posts WHERE id = ?
  `, [testId]);

  assert.equal(vacancies[0].openings, 2);

  pass('Applications do not reduce available openings');

  const remainingJobs = await jobsAll(`
    SELECT * FROM job_posts
    WHERE id != ? ORDER BY id
  `, [testId]);

  assert.deepEqual(remainingJobs, originalJobs);

  pass('All five original vacancies preserved');

  const remainingApplications = await all(`
    SELECT id FROM job_applications
    WHERE email != ? ORDER BY id
  `, [email]);

  assert.deepEqual(
    remainingApplications,
    originalApplications
  );

  pass('Existing application record IDs preserved');
}

(async () => {
  try {
    await test();
  } catch (error) {
    console.error('FAIL:', error.message);
    process.exitCode = 1;
  } finally {
    try {
      await run(`
        DELETE FROM job_applications
        WHERE email = ? AND job_id = ?
      `, [email, testId]);

      const records = await all(`
        SELECT id FROM job_applications WHERE email = ?
      `, [email]);

      assert.equal(records.length, 0);

      pass('Temporary application records removed');

      await jobsRun(`
        DELETE FROM job_posts
        WHERE id = ? AND slug = ?
          AND source_managed = 0
      `, [testId, testSlug]);

      const jobs = await jobsAll(`
        SELECT id FROM job_posts WHERE id = ?
      `, [testId]);

      assert.equal(jobs.length, 0);

      pass('Temporary vacancy removed');

    } catch (error) {
      console.error('Cleanup failure:', error.message);
      process.exitCode = 1;
    } finally {
      db.close();
      jobsDb.close();
    }

    console.log('\n==============================');
    console.log(`TOTAL PASSED: ${passed}/18`);
    console.log(
      'TEST SUITE:',
      process.exitCode ? 'FAILED' : 'PASSED'
    );
    console.log('==============================');
  }
})();
