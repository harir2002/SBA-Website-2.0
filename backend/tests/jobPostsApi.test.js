const assert = require('node:assert/strict');
const readline = require('node:readline');
const { Writable } = require('node:stream');
let muted = false;
const { randomUUID } = require('node:crypto');
const {
  jobsDb,
  run,
  all
} = require('../config/jobsDatabase');

const base = 'http://localhost:5000/api';

let cookie = '';
let csrfToken = '';
let passed = 0;
let testId = null;

const marker = randomUUID();
const testTitle = `QA Temporary Vacancy ${marker}`;
const testSlug = testTitle.toLowerCase()
  .replace(/[^a-z0-9]+/g, '-');

function pass(message) {
  passed++;
  console.log(`PASS ${passed}: ${message}`);
}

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

async function request(
  endpoint,
  method = 'GET',
  body,
  authenticated = true,
  token = csrfToken
) {
  const headers = {};

  if (authenticated && cookie) {
    headers.Cookie = cookie;
  }

  if (authenticated && token) {
    headers['X-CSRF-Token'] = token;
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(
    base + endpoint,
    {
      method,
      headers,
      body: body === undefined
        ? undefined
        : JSON.stringify(body)
    }
  );

  return {
    status: response.status,
    data: await response.json(),
    cookie: response.headers.get('set-cookie')
  };
}

async function main() {
  const username = (await ask('Admin username: ')).trim();
  const password = await askPassword();
  rl.close();

  const login = await request(
    '/admin/login',
    'POST',
    { username, password },
    false
  );

  assert.equal(login.status, 200, 'Login failed');
  assert.ok(login.cookie, 'Session cookie missing');

  cookie = login.cookie.split(';')[0];

  const me = await request('/admin/me');

  assert.equal(me.status, 200);

  csrfToken = me.data.csrfToken ||
    me.data.session?.csrfToken ||
    me.data.admin?.csrfToken ||
    login.data.csrfToken;

  assert.ok(csrfToken, 'CSRF token missing');

  pass('Administrator login and session verified');

  const original = await all(`
    SELECT * FROM job_posts ORDER BY id
  `);

  assert.equal(original.length, 5);

  const listing = await request('/admin/jobs');

  assert.equal(listing.status, 200);
  assert.equal(listing.data.jobs.length, 5);

  pass('Authenticated administrator can view all jobs');

  const job = {
    title: testTitle,
    department: 'Technical',
    openings: 2,
    experience: 'Freshers',
    location: 'Chennai',
    workMode: 'On-site',
    employmentType: 'Full-time',
    summary: 'Temporary automated QA vacancy.',
    responsibilities: ['Temporary QA responsibility'],
    preferredSkills: ['Temporary QA skill'],
    education: 'Engineering degree',
    benefits: 'As per company policy',
    recruiterEmail: 'qa@example.com',
    status: 'Open'
  };

  let result = await request(
    '/admin/jobs', 'POST', job, false
  );

  assert.equal(result.status, 401);
  pass('Unauthorized job creation rejected');

  result = await request(
    '/admin/jobs/' + original[0].id,
    'PATCH',
    { version: original[0].version },
    false
  );

  assert.equal(result.status, 401);
  pass('Unauthorized job editing rejected');

  result = await request(
    '/admin/jobs', 'POST', job, true, ''
  );

  assert.equal(result.status, 403);
  pass('Missing CSRF token rejected');

  result = await request(
    '/admin/jobs', 'POST', job, true, 'invalid-token'
  );

  assert.equal(result.status, 403);
  pass('Invalid CSRF token rejected');

  result = await request(
    '/admin/jobs',
    'POST',
    { ...job, openings: -1 }
  );

  assert.equal(result.status, 400);
  pass('Invalid vacancy count rejected');

  result = await request(
    '/admin/jobs',
    'POST',
    { ...job, openings: 0 }
  );

  assert.equal(result.status, 400);
  pass('Open job with zero vacancies rejected');

  result = await request(
    '/admin/jobs', 'POST', job
  );

  assert.equal(result.status, 201);
  assert.ok(result.data.job);

  testId = result.data.job.id;

  let version = result.data.job.version;

  assert.equal(version, 1);

  pass('Temporary HR vacancy created successfully');

  result = await request('/jobs');

  assert.equal(result.status, 200);
  assert.ok(result.data.jobs.some(j => j.id === testId));

  pass('New HR vacancy appears in public listings');

  result = await request('/jobs/' + testSlug);

  assert.equal(result.status, 200);
  assert.equal(result.data.job.id, testId);

  pass('New vacancy details publicly accessible');

  result = await request(
    '/admin/jobs', 'POST', job
  );

  assert.equal(result.status, 409);
  pass('Duplicate vacancy URL rejected');

  result = await request(
    '/admin/jobs/' + testId,
    'PATCH',
    {
      version,
      openings: 3,
      summary: 'Updated QA description.'
    }
  );

  assert.equal(result.status, 200);
  assert.equal(result.data.job.openings, 3);
  assert.equal(result.data.job.version, version + 1);

  const oldVersion = version;
  version = result.data.job.version;

  pass('Job editing and version increment verified');

  result = await request('/jobs/' + testSlug);

  assert.equal(result.data.job.openings, 3);
  assert.equal(
    result.data.job.summary,
    'Updated QA description.'
  );

  pass('HR edits reflected in public job details');

  result = await request(
    '/admin/jobs/' + testId,
    'PATCH',
    { version: oldVersion, openings: 4 }
  );

  assert.equal(result.status, 409);
  pass('Outdated version rejected');

  result = await request(
    '/admin/jobs/' + testId,
    'PATCH',
    { version, status: 'Closed' },
    true,
    ''
  );

  assert.equal(result.status, 403);
  pass('Job editing without CSRF rejected');

  result = await request(
    '/admin/jobs/' + testId,
    'PATCH',
    { version, status: 'Closed' }
  );

  assert.equal(result.status, 200);
  assert.equal(result.data.job.status, 'Closed');

  version = result.data.job.version;

  pass('Vacancy closed successfully');

  result = await request('/jobs');

  assert.equal(result.status, 200);
  assert.ok(!result.data.jobs.some(j => j.id === testId));

  pass('Closed vacancy excluded from public listings');

  result = await request('/jobs/' + testSlug);

  assert.equal(result.status, 404);
  pass('Closed vacancy detail URL returns 404');

  result = await request('/admin/jobs');

  assert.ok(result.data.jobs.some(
    j => j.id === testId && j.status === 'Closed'
  ));

  pass('Closed vacancy retained in HR records');

  result = await request(
    '/admin/jobs/' + testId,
    'PATCH',
    { version, status: 'Open' }
  );

  assert.equal(result.status, 200);
  assert.equal(result.data.job.status, 'Open');

  pass('Closed vacancy reopened successfully');

  result = await request('/jobs/' + testSlug);

  assert.equal(result.status, 200);
  pass('Reopened vacancy publicly accessible');

  const after = await all(`
    SELECT * FROM job_posts
    WHERE id != ?
    ORDER BY id
  `, [testId]);

  assert.deepEqual(after, original);

  pass('All five original job records unchanged');
}

(async () => {
  try {
    await main();
  } catch (error) {
    console.error('FAIL:', error.message);
    process.exitCode = 1;
  } finally {
    try {
      await run(`
        DELETE FROM job_posts
        WHERE slug = ?
          AND title = ?
          AND source_managed = 0
      `, [testSlug, testTitle]);

      const remaining = await all(`
        SELECT id FROM job_posts WHERE slug = ?
      `, [testSlug]);

      assert.equal(remaining.length, 0);

      pass('Temporary QA vacancy cleanup verified');

      if (cookie && csrfToken) {
        const logout = await request(
          '/admin/logout', 'POST', {}
        );

        assert.equal(logout.status, 200);

        pass('Administrator test session logged out');
      }

    } catch (error) {
      console.error('Cleanup failure:', error.message);
      process.exitCode = 1;
    } finally {
      jobsDb.close();
    }

    console.log('\n==============================');
    console.log(`TOTAL PASSED: ${passed}/25`);
    console.log(
      'TEST SUITE:',
      process.exitCode ? 'FAILED' : 'PASSED'
    );
    console.log('==============================');
  }
})();