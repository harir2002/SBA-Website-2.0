
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const {
  db,
  run,
  initializeDatabase
} = require('../config/database');

const {
  hashPassword
} = require('../services/passwordService');

const BASE_URL = 'http://localhost:5000/api/admin';

const suffix = crypto.randomBytes(6).toString('hex');
const originalUsername = `qa_admin_${suffix}`;
const updatedUsername = `qa_updated_${suffix}`;

const password = crypto.randomBytes(24).toString('hex');

let adminId;
const sessions = [];

async function request(endpoint, method = 'GET', session, body) {
  const headers = {
    'Content-Type': 'application/json'
  };

  if (session) {
    headers.Cookie = session.cookie;
    headers['X-CSRF-Token'] = session.csrfToken;
  }

  return fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {})
  });
}

async function login(username) {
  const response = await request('/login', 'POST', null, {
    username,
    password
  });

  assert.equal(response.status, 200, 'Login failed');

  const data = await response.json();
  const setCookie = response.headers.get('set-cookie');

  assert.ok(setCookie);
  assert.ok(data.csrfToken);

  const session = {
    cookie: setCookie.split(';')[0],
    csrfToken: data.csrfToken
  };

  sessions.push(session);

  return session;
}

async function changeUsername(session, username) {
  return request('/account', 'POST', session, {
    username,
    currentPassword: password,
    newPassword: '',
    confirmPassword: ''
  });
}

async function testAccountSecurity() {
  await initializeDatabase();

  const result = await run(
    'INSERT INTO admins (username, password_hash) VALUES (?, ?)',
    [originalUsername, await hashPassword(password)]
  );

  adminId = result.lastID;

  console.log('PASS: Isolated temporary administrator created.');

  const sessionA = await login(originalUsername);
  const sessionB = await login(originalUsername);
  const sessionC = await login(originalUsername);

  for (const session of [sessionA, sessionB, sessionC]) {
    assert.equal(
      (await request('/me', 'GET', session)).status,
      200
    );
  }

  console.log('PASS: Multiple independent sessions authenticated.');

  const invalidCsrf = await changeUsername(
    { ...sessionA, csrfToken: 'invalid-token' },
    updatedUsername
  );

  assert.equal(invalidCsrf.status, 403);

  console.log('PASS: Account update rejects invalid CSRF token.');

  const invalidPassword = await request(
    '/account', 'POST', sessionA, {
      username: updatedUsername,
      currentPassword: 'IncorrectPassword123!',
      newPassword: '',
      confirmPassword: ''
    }
  );

  assert.equal(invalidPassword.status, 403);

  console.log('PASS: Incorrect current password rejected.');

  const update = await changeUsername(
    sessionA,
    updatedUsername
  );

  assert.equal(update.status, 200);

  console.log('PASS: Username-only update successful.');

  assert.equal(
    (await request('/me', 'GET', sessionA)).status,
    401
  );

  console.log('PASS: Current session invalidated.');

  assert.equal(
    (await request('/me', 'GET', sessionB)).status,
    401
  );

  console.log('PASS: Other active session invalidated.');

  const newSession = await login(updatedUsername);

  console.log('PASS: Updated username accepts existing password.');

  const restore = await changeUsername(
    newSession,
    originalUsername
  );

  assert.equal(restore.status, 200);

  console.log('PASS: Username changed back successfully.');

  assert.equal(
    (await request('/me', 'GET', sessionC)).status,
    401
  );

  console.log('PASS: Old untouched session cannot become valid again.');

  const finalSession = await login(originalUsername);

  assert.equal(
    (await request('/me', 'GET', finalSession)).status,
    200
  );

  console.log('PASS: Fresh authentication works correctly.');

  console.log('\nALL 11 ACCOUNT SECURITY CHECKS PASSED.');
}

testAccountSecurity()
  .catch(error => {
    console.error('TEST FAILED:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    try {
      for (const session of sessions) {
        await request('/logout', 'POST', session, {})
          .catch(() => {});
      }

      if (adminId !== undefined) {
        await run(
          'DELETE FROM admin_sessions WHERE json_extract(session_data, ?) = ?',
          ['$.adminId', adminId]
        );

        await run(
          'DELETE FROM admins WHERE id = ?',
          [adminId]
        );

        console.log('Temporary test account and sessions removed.');
      }
    } catch (error) {
      console.error('Cleanup failed:', error.message);
      process.exitCode = 1;
    } finally {
      db.close();
    }
  });
