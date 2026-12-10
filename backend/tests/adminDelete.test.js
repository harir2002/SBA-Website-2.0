
const assert = require('node:assert/strict');
const readline = require('node:readline');
const { Writable } = require('node:stream');
const { randomUUID } = require('node:crypto');
const { db, run, all } = require('../config/database');

const BASE_URL = 'http://localhost:5000/api/admin';
const marker = `delete-test-${randomUUID()}`;

const contactEmail = `${marker}-contact@example.com`;
const jobEmail = `${marker}-job@example.com`;

let muted = false;
let cookie;
let csrfToken;
let passed = 0;

const output = new Writable({
  write(chunk, encoding, callback) {
    if (!muted) process.stdout.write(chunk);
    callback();
  }
});

const rl = readline.createInterface({
  input: process.stdin,
  output,
  terminal: true,
  historySize: 0
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

async function askPassword() {
  process.stdout.write('Enter admin password: ');
  muted = true;

  try {
    return await ask('');
  } finally {
    muted = false;
    process.stdout.write('\n');
  }
}

function pass(message) {
  passed++;
  console.log(`PASS: ${message}`);
}

async function request(endpoint, method = 'GET',
  expectedStatus = 200, authenticated = true,
  token = csrfToken) {

  const headers = {};

  if (authenticated && cookie) {
    headers.Cookie = cookie;
  }

  if (token) {
    headers['X-CSRF-Token'] = token;
  }

  const response = await fetch(
    `${BASE_URL}/${endpoint}`,
    { method, headers }
  );

  assert.equal(
    response.status,
    expectedStatus,
    `${method} ${endpoint}: unexpected status`
  );

  return response.json();
}

async function countRecord(table, id, email) {
  const rows = await all(
    `SELECT COUNT(*) AS total FROM ${table}
     WHERE id = ? AND email = ?`,
    [id, email]
  );

  return rows[0].total;
}

async function test() {
  const username = (await ask(
    'Enter admin username: '
  )).trim();

  const password = await askPassword();

  const login = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });

  assert.equal(login.status, 200, 'Login failed');

  const loginData = await login.json();
  csrfToken = loginData.csrfToken;

  const setCookie = login.headers.get('set-cookie');

  assert.ok(setCookie);
  assert.ok(csrfToken);

  cookie = setCookie.split(';')[0];

  pass('Administrator login successful.');

  const before = (await request('stats')).stats;

  const contact = await run(`
    INSERT INTO contact_enquiries
    (full_name, email, phone_code, phone,
     company, message, source, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?,
      datetime('now'), datetime('now', '+90 days'))
  `, [
    'Automated Delete Contact Test',
    contactEmail,
    '+91',
    '9999999999',
    'Test Company',
    'Automated manual deletion testing',
    'contact'
  ]);

  const job = await run(`
    INSERT INTO job_applications
    (job_id, job_slug, job_title, full_name,
     email, mobile, current_location,
     years_of_experience, linkedin_url,
     cover_note, consent, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1,
      datetime('now'), datetime('now', '+90 days'))
  `, [
    'TEST-DELETE',
    'test-delete-role',
    'Test Engineer',
    'Automated Delete Job Test',
    jobEmail,
    '9999999999',
    'Chennai',
    '5+ years',
    'https://www.linkedin.com/in/test-user',
    'Automated manual deletion testing'
  ]);

  const contactId = contact.lastID;
  const jobId = job.lastID;

  assert.equal(await countRecord(
    'contact_enquiries', contactId, contactEmail
  ), 1);

  assert.equal(await countRecord(
    'job_applications', jobId, jobEmail
  ), 1);

  pass('Isolated dummy records created.');

  const contactEndpoint = `contacts/${contactId}`;
  const jobEndpoint = `applications/${jobId}`;

  console.log('\n===== AUTHENTICATION =====');

  await request(
    contactEndpoint, 'DELETE', 401, false, null
  );
  pass('Unauthenticated contact deletion rejected.');

  await request(
    jobEndpoint, 'DELETE', 401, false, null
  );
  pass('Unauthenticated job deletion rejected.');

  console.log('\n===== CSRF PROTECTION =====');

  await request(
    contactEndpoint, 'DELETE', 403, true, null
  );
  pass('Contact deletion without CSRF rejected.');

  await request(
    jobEndpoint, 'DELETE', 403, true, null
  );
  pass('Job deletion without CSRF rejected.');

  await request(
    contactEndpoint, 'DELETE', 403, true, 'invalid-token'
  );
  pass('Invalid contact CSRF token rejected.');

  await request(
    jobEndpoint, 'DELETE', 403, true, 'invalid-token'
  );
  pass('Invalid job CSRF token rejected.');

  console.log('\n===== RECORD ID VALIDATION =====');

  for (const id of ['abc', '0', '-1']) {
    await request(`contacts/${id}`, 'DELETE', 400);
    pass(`Invalid contact ID ${id} rejected.`);

    await request(`applications/${id}`, 'DELETE', 400);
    pass(`Invalid job ID ${id} rejected.`);
  }

  assert.equal(await countRecord(
    'contact_enquiries', contactId, contactEmail
  ), 1);

  assert.equal(await countRecord(
    'job_applications', jobId, jobEmail
  ), 1);

  pass('Records preserved after rejected requests.');

  console.log('\n===== CONTACT DELETION =====');

  const contactResult = await request(
    contactEndpoint, 'DELETE'
  );

  assert.equal(contactResult.success, true);
  pass('Contact deletion API successful.');

  assert.equal(await countRecord(
    'contact_enquiries', contactId, contactEmail
  ), 0);

  pass('Contact permanently removed from active database.');

  const contacts = await request('contacts');

  assert.ok(!contacts.contacts.some(
    row => row.id === contactId
  ));

  pass('Deleted contact excluded from API results.');

  assert.equal(await countRecord(
    'job_applications', jobId, jobEmail
  ), 1);

  pass('Job application unaffected by contact deletion.');

  await request(contactEndpoint, 'DELETE', 404);
  pass('Repeated contact deletion returns 404.');

  console.log('\n===== JOB APPLICATION DELETION =====');

  const jobResult = await request(
    jobEndpoint, 'DELETE'
  );

  assert.equal(jobResult.success, true);
  pass('Job application deletion API successful.');

  assert.equal(await countRecord(
    'job_applications', jobId, jobEmail
  ), 0);

  pass('Job permanently removed from active database.');

  const applications = await request('applications');

  assert.ok(!applications.applications.some(
    row => row.id === jobId
  ));

  pass('Deleted job excluded from API results.');

  await request(jobEndpoint, 'DELETE', 404);
  pass('Repeated job deletion returns 404.');

  console.log('\n===== DASHBOARD VERIFICATION =====');

  const after = await request('stats');

  assert.equal(
    after.stats.total_contacts,
    before.total_contacts
  );

  assert.equal(
    after.stats.total_applications,
    before.total_applications
  );

  pass('Dashboard statistics restored to original counts.');

  assert.equal(after.retentionDays, 90);
  pass('Automatic 90-day retention remains configured.');

  console.log(`\nALL ${passed} ADMIN DELETION CHECKS PASSED.`);
}

async function cleanup() {
  await run(
    'DELETE FROM contact_enquiries WHERE email = ?',
    [contactEmail]
  );

  await run(
    'DELETE FROM job_applications WHERE email = ?',
    [jobEmail]
  );

  console.log('\nDummy test records cleaned up.');

  if (cookie && csrfToken) {
    const response = await fetch(`${BASE_URL}/logout`, {
  method: 'POST',
  headers: {
    Cookie: cookie,
    'Content-Type': 'application/json',
    'X-CSRF-Token': csrfToken
  },
  body: '{}'
});

assert.equal(response.status, 200);
    console.log('Administrator logged out.');
  }
}

test()
  .catch(error => {
    console.error('TEST FAILED:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    try {
      await cleanup();
    } catch (error) {
      console.error('Cleanup failed:', error.message);
      process.exitCode = 1;
    } finally {
      rl.close();
      db.close();
    }
  });
