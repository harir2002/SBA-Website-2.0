
const assert = require('node:assert/strict');
const readline = require('node:readline');
const { Writable } = require('node:stream');

const BASE_URL = 'http://localhost:5000/api/admin';

let muted = false;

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
  return new Promise(resolve => {
    rl.question(question, resolve);
  });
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

async function testAuthentication() {
  const username = (await ask('Enter admin username: ')).trim();
  const password = await askPassword();

  let cookie;
  let csrfToken;

  try {
    // 1. Successful login
    const login = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });

    assert.equal(login.status, 200, 'Login failed');

    const loginData = await login.json();

    assert.equal(loginData.success, true);

    csrfToken = loginData.csrfToken;

    const setCookie = login.headers.get('set-cookie');

    assert.ok(setCookie, 'Session cookie missing');

    cookie = setCookie.split(';')[0];

    console.log('PASS: Administrator login successful.');

    // 2. Cookie security
    assert.ok(/;\s*HttpOnly/i.test(setCookie));
    assert.ok(/;\s*SameSite=Strict/i.test(setCookie));
    assert.ok(/;\s*Path=\/api\/admin/i.test(setCookie));

    console.log('PASS: HttpOnly cookie enabled.');
    console.log('PASS: SameSite Strict enabled.');
    console.log('PASS: Admin cookie path verified.');

    // 3. Authenticated administrator access
    const me = await fetch(`${BASE_URL}/me`, {
      headers: { Cookie: cookie }
    });

    assert.equal(me.status, 200);

    const meData = await me.json();

    assert.equal(meData.admin.username, username.toLowerCase());
    assert.equal('password_hash' in meData.admin, false);

    console.log('PASS: Authenticated administrator verified.');
    console.log('PASS: Password hash not exposed.');

    // 4. CSRF rejection
    const invalidLogout = await fetch(`${BASE_URL}/logout`, {
      method: 'POST',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/json',
        'X-CSRF-Token': 'invalid-token'
      },
      body: '{}'
    });

    assert.equal(invalidLogout.status, 403);

    console.log('PASS: Invalid CSRF token rejected.');

    // 5. Secure logout
    const logout = await fetch(`${BASE_URL}/logout`, {
      method: 'POST',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken
      },
      body: '{}'
    });

    assert.equal(logout.status, 200);

    console.log('PASS: Administrator logout successful.');

    // 6. Reuse old session after logout
    const afterLogout = await fetch(`${BASE_URL}/me`, {
      headers: { Cookie: cookie }
    });

    assert.equal(afterLogout.status, 401);

    console.log('PASS: Session access rejected after logout.');

    console.log('\nALL 9 AUTHENTICATION CHECKS PASSED.');

  } finally {
    if (cookie && csrfToken) {
      await fetch(`${BASE_URL}/logout`, {
        method: 'POST',
        headers: {
          Cookie: cookie,
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: '{}'
      }).catch(() => {});
    }
  }
}

testAuthentication()
  .catch(error => {
    console.error('TEST FAILED:', error.message);
    process.exitCode = 1;
  })
  .finally(() => rl.close());
