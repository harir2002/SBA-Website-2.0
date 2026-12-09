
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { promisify } = require('node:util');

const d = require('../config/database');
const SQLiteSessionStore = require('../services/sessionStore');

const store = new SQLiteSessionStore();

const set = promisify(store.set.bind(store));
const get = promisify(store.get.bind(store));
const touch = promisify(store.touch.bind(store));
const destroy = promisify(store.destroy.bind(store));

async function testSessions() {
  await d.initializeDatabase();
  await store.initialize();

  const validId = `test-${randomUUID()}`;
  const expiredId = `test-${randomUUID()}`;

  try {
    const sessionData = {
      adminId: 1,
      cookie: {
        expires: new Date(Date.now() + 1800000)
      }
    };

    // Test session creation.
    await set(validId, sessionData);

    const saved = await get(validId);
    assert.equal(saved.adminId, 1);

    console.log('PASS: Session created and stored.');
    console.log('PASS: Valid session retrieved.');

    // Test session renewal.
    const renewedExpiry = Date.now() + 1860000;

    sessionData.cookie.expires = new Date(renewedExpiry);

    await touch(validId, sessionData);

    const renewed = await get(validId);

    assert.equal(
      new Date(renewed.cookie.expires).getTime(),
      renewedExpiry
    );

    console.log('PASS: Session expiry renewed.');

    // Test expired session rejection.
    await set(expiredId, {
      adminId: 1,
      cookie: {
        expires: new Date(Date.now() - 60000)
      }
    });

    assert.equal(await get(expiredId), null);

    console.log('PASS: Expired session rejected.');

    // Test expired session cleanup.
    await store.cleanup();

    const expiredRows = await d.all(
      'SELECT sid FROM admin_sessions WHERE sid = ?',
      [expiredId]
    );

    assert.equal(expiredRows.length, 0);

    console.log('PASS: Expired session deleted.');

    // Test session destruction.
    await destroy(validId);

    assert.equal(await get(validId), null);

    console.log('PASS: Session destroyed successfully.');

    console.log('\nALL 6 SESSION TESTS PASSED.');

  } finally {
    await destroy(validId);
    await destroy(expiredId);

    console.log('Dummy session records removed.');
  }
}

testSessions()
  .catch(error => {
    console.error('TEST FAILED:', error);
    process.exitCode = 1;
  })
  .finally(() => d.db.close());
