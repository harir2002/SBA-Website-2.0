
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const d = require('../config/database');
const r = require('../services/retentionService');

async function testRetention() {
  await d.initializeDatabase();

  const email = `test-${randomUUID()}@example.com`;

  try {
    // Create expired and valid contact records.
    for (const expiry of ['-1 day', '+90 days']) {
      await d.run(`
        INSERT INTO contact_enquiries
        (full_name, email, phone, company,
         message, source, expires_at)
        VALUES (?, ?, ?, ?, ?, ?,
                datetime('now', ?))
      `, [
        'Retention Test',
        email,
        '9999999999',
        'Test Company',
        'Dummy enquiry',
        'footer',
        expiry
      ]);
    }

    // Create expired and valid job applications.
    for (const expiry of ['-1 day', '+90 days']) {
      await d.run(`
        INSERT INTO job_applications
        (job_id, job_slug, job_title,
         full_name, email, mobile,
         current_location, years_of_experience,
         linkedin_url, consent, expires_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                datetime('now', ?))
      `, [
        'TEST001',
        'test-role',
        'Test Role',
        'Retention Test',
        email,
        '9999999999',
        'Chennai',
        'Fresher',
        'https://linkedin.com/in/test-user',
        1,
        expiry
      ]);
    }

    console.log('\nBEFORE CLEANUP');

    const beforeContacts = await d.all(
      'SELECT id, expires_at FROM contact_enquiries WHERE email = ?',
      [email]
    );

    const beforeJobs = await d.all(
      'SELECT id, expires_at FROM job_applications WHERE email = ?',
      [email]
    );

    console.log('Contact records:', beforeContacts.length);
    console.log('Job applications:', beforeJobs.length);

    assert.equal(beforeContacts.length, 2);
    assert.equal(beforeJobs.length, 2);

    const result = await r.deleteExpiredRecords();

    console.log('\nCLEANUP RESULT');
    console.log(result);

    const contacts = await d.all(`
      SELECT id, expires_at,
      expires_at > datetime('now') AS valid
      FROM contact_enquiries WHERE email = ?
    `, [email]);

    const jobs = await d.all(`
      SELECT id, expires_at,
      expires_at > datetime('now') AS valid
      FROM job_applications WHERE email = ?
    `, [email]);

    assert.equal(contacts.length, 1);
    assert.equal(jobs.length, 1);
    assert.equal(contacts[0].valid, 1);
    assert.equal(jobs[0].valid, 1);

    console.log('\nAFTER CLEANUP');
    console.log('Contact records remaining:', contacts.length);
    console.log('Job applications remaining:', jobs.length);

    console.log('\nPASS: Expired contact record deleted.');
    console.log('PASS: Expired job application deleted.');
    console.log('PASS: Valid contact record preserved.');
    console.log('PASS: Valid job application preserved.');

  } finally {
    await d.run(
      'DELETE FROM contact_enquiries WHERE email = ?',
      [email]
    );

    await d.run(
      'DELETE FROM job_applications WHERE email = ?',
      [email]
    );

    console.log('\nDummy test records removed.');
  }
}

testRetention()
  .catch(error => {
    console.error('TEST FAILED:', error);
    process.exitCode = 1;
  })
  .finally(() => d.db.close());
