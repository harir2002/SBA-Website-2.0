
const assert = require('node:assert/strict');
const readline = require('node:readline');
const { Writable } = require('node:stream');
const { randomUUID } = require('node:crypto');
const { db, run } = require('../config/database');

const BASE_URL = 'http://localhost:5000/api/admin';
const marker = randomUUID();

let muted = false;
let cookie;
let csrfToken;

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

async function get(endpoint, expectedStatus = 200) {
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    headers: { Cookie: cookie }
  });

  assert.equal(response.status, expectedStatus);
  return response.json();
}

async function insertContact(source, expired = false) {
  const email = `${marker}-${source}-${expired}@example.com`;

  const result = await run(`
    INSERT INTO contact_enquiries
    (full_name, email, phone_code, phone,
     company, message, source, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?,
      datetime('now', ?), datetime('now', ?))
  `, [
    'Dummy Contact User',
    email,
    '+91',
    '9999999999',
    'Test Company',
    'Administrator data retrieval testing',
    source,
    expired ? '-91 days' : '0 days',
    expired ? '-1 day' : '+90 days'
  ]);

  return result.lastID;
}

async function insertApplication(expired = false) {
  const result = await run(`
    INSERT INTO job_applications
    (job_id, job_slug, job_title, full_name,
     email, mobile, current_location,
     years_of_experience, linkedin_url,
     cover_note, consent, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1,
      datetime('now', ?), datetime('now', ?))
  `, [
    'TEST001',
    'test-role',
    'Test Engineer',
    'Dummy Job Applicant',
    `${marker}-job-${expired}@example.com`,
    '9999999999',
    'Chennai',
    '5+ years',
    'https://www.linkedin.com/in/test-user',
    'Administrator retrieval testing',
    expired ? '-91 days' : '0 days',
    expired ? '-1 day' : '+90 days'
  ]);

  return result.lastID;
}

async function test() {
  const username = (await ask('Enter admin username: ')).trim();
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

  cookie = setCookie.split(';')[0];

  console.log('\nPASS: Administrator login successful.');

  const before = (await get('stats')).stats;

  const contactId = await insertContact('contact');
  const homeId = await insertContact('home');
  const footerId = await insertContact('footer');
  const expiredContactId = await insertContact('contact', true);

  const jobId = await insertApplication();
  const expiredJobId = await insertApplication(true);

  console.log('Dummy test records created.\n');

  const contacts = await get('contacts');

  for (const id of [contactId, homeId, footerId]) {
    assert.ok(contacts.contacts.some(row => row.id === id));
  }

  console.log('PASS: All three contact sources retrieved.');

  const contactOnly = await get('contacts?source=contact');

  assert.ok(contactOnly.contacts.some(row => row.id === contactId));
  assert.ok(contactOnly.contacts.every(row => row.source === 'contact'));

  console.log('PASS: Contact page filtering.');

  const homeOnly = await get('contacts?source=home');

  assert.ok(homeOnly.contacts.some(row => row.id === homeId));
  assert.ok(homeOnly.contacts.every(row => row.source === 'home'));

  console.log('PASS: Home page filtering.');

  const footerOnly = await get('contacts?source=footer');

  assert.ok(footerOnly.contacts.some(row => row.id === footerId));
  assert.ok(footerOnly.contacts.every(row => row.source === 'footer'));

  console.log('PASS: Footer filtering.');

  await get('contacts?source=invalid', 400);

  console.log('PASS: Invalid source rejected.');

  const applications = await get('applications');

  assert.ok(applications.applications.some(row => row.id === jobId));

  console.log('PASS: Job application retrieved.');

  assert.ok(!contacts.contacts.some(
    row => row.id === expiredContactId
  ));

  console.log('PASS: Expired contact excluded.');

  assert.ok(!applications.applications.some(
    row => row.id === expiredJobId
  ));

  console.log('PASS: Expired job application excluded.');

  const dashboard = await get('stats');

  assert.equal(dashboard.stats.total_contacts, before.total_contacts + 3);
  assert.equal(dashboard.stats.contact_page, before.contact_page + 1);
  assert.equal(dashboard.stats.home_page, before.home_page + 1);
  assert.equal(dashboard.stats.footer, before.footer + 1);
  assert.equal(dashboard.stats.total_applications, before.total_applications + 1);

  console.log('PASS: Dashboard statistics verified.');

  assert.equal(dashboard.retentionDays, 90);

  console.log('PASS: Dashboard retention period is 90 days.');

  console.log('\nALL 11 ADMIN DATA CHECKS PASSED.');
}

async function cleanup() {
  await run(
    'DELETE FROM contact_enquiries WHERE email LIKE ?',
    [`${marker}-%`]
  );

  await run(
    'DELETE FROM job_applications WHERE email LIKE ?',
    [`${marker}-%`]
  );

  console.log('\nDummy test records removed.');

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
    } catch {
      console.error('Cleanup failed. Manual verification required.');
      process.exitCode = 1;
    } finally {
      rl.close();
      db.close();
    }
  });
