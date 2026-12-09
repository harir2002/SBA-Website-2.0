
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

async function createAdmin() {
  await initializeDatabase();

  const username = (
    await ask('Enter admin username: ')
  ).trim().toLowerCase();

  if (!/^[a-z0-9_-]{4,50}$/.test(username)) {
    throw new Error(
      'Username must contain 4–50 valid characters.'
    );
  }

  const existing = await all(
    'SELECT id FROM admins WHERE username = ?',
    [username]
  );

  if (existing.length > 0) {
    throw new Error('Administrator already exists.');
  }

  const password = await askPassword(
    'Enter admin password: '
  );

  const confirmPassword = await askPassword(
    'Confirm admin password: '
  );

  if (password !== confirmPassword) {
    throw new Error('Passwords do not match.');
  }

  const passwordHash = await hashPassword(password);

  await run(`
    INSERT INTO admins (username, password_hash)
    VALUES (?, ?)
  `, [username, passwordHash]);

  console.log('\nAdministrator created successfully.');
  console.log('Username:', username);
  console.log('Password stored securely as a hash.');
}

createAdmin()
  .catch(error => {
    console.error('Account creation failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => {
    rl.close();
    db.close();
  });
