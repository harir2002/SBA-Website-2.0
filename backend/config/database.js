
const sqlite3 = require('sqlite3').verbose();
const path = require('node:path');
const fs = require('node:fs');

const dataDir = path.join(__dirname, '..', 'data');

fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'sba.db');

const db = new sqlite3.Database(dbPath);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);

      resolve({
        lastID: this.lastID,
        changes: this.changes
      });
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

async function initializeDatabase() {
  await run('PRAGMA foreign_keys = ON');
  await run('PRAGMA secure_delete = ON');
  await run('PRAGMA busy_timeout = 5000');

  await run(`
    CREATE TABLE IF NOT EXISTS contact_enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone_code TEXT NOT NULL DEFAULT '+91',
      phone TEXT NOT NULL,
      company TEXT,
      message TEXT NOT NULL,
      source TEXT NOT NULL CHECK (
        source IN ('contact', 'home', 'footer')
      ),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      expires_at TEXT NOT NULL DEFAULT (
        datetime('now', '+90 days')
      )
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS job_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      job_id TEXT NOT NULL,
      job_slug TEXT NOT NULL,
      job_title TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      mobile TEXT NOT NULL,
      current_location TEXT NOT NULL,
      years_of_experience TEXT NOT NULL,
      linkedin_url TEXT NOT NULL,
      cover_note TEXT,
      consent INTEGER NOT NULL CHECK (consent = 1),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      expires_at TEXT NOT NULL DEFAULT (
        datetime('now', '+90 days')
      )
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE INDEX IF NOT EXISTS idx_contact_expiry
    ON contact_enquiries(expires_at)
  `);

  await run(`
    CREATE INDEX IF NOT EXISTS idx_job_expiry
    ON job_applications(expires_at)
  `);

  console.log('SQLite3 database initialized successfully.');
}

module.exports = {
  db,
  run,
  all,
  initializeDatabase
};
