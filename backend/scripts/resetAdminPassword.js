
const readline = require('node:readline');
const { Writable } = require('node:stream');

const {
  db,
  run,
  all,
  initializeDatabase
} = require('../config/database');

const {
  hashPassword
} = require('../services/passwordService');

let muted = false;

const output = new Writable({
  write(chunk, encoding, callback) {
    if (!muted) {
      process.stdout.write(chunk);
    }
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

async function askPassword(question) {
  process.stdout.write(question);
  muted = true;

  try {
    return await ask('');
  } finally {
    muted = false;
    process.stdout.write('\n');
  }
}

async function resetPassword() {
  await initializeDatabase();

  const username = (
    await ask('Enter admin username: ')
  ).trim().toLowerCase();

  const admins = await all(
    'SELECT id, username, password_hash FROM admins WHERE username = ?',
    [username]
  );

  if (!admins.length) {
    throw new Error('Administrator account not found.');
  }

  const password = await askPassword(
    'Enter new password (12-128 characters): '
  );

  const confirmation = await askPassword(
    'Confirm new password: '
  );

  if (password !== confirmation) {
    throw new Error('Passwords do not match.');
  }

  const passwordHash = await hashPassword(password);

  const result = await run(`
    UPDATE admins
    SET password_hash = ?
    WHERE id = ? AND username = ? AND password_hash = ?
  `, [
    passwordHash,
    admins[0].id,
    username,
    admins[0].password_hash
  ]);

  if (result.changes !== 1) {
    throw new Error('Account changed. Please retry.');
  }

  console.log('\nPassword reset successfully.');
  console.log('Username:', username);
  console.log('Previous sessions are no longer valid.');
  console.log('Sign in using the new password.');
}

resetPassword()
  .catch(error => {
    console.error('Password reset failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => {
    rl.close();
    db.close();
  });
