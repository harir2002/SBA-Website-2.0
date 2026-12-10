const sqlite3 = require('sqlite3').verbose();
const path = require('node:path');
const fs = require('node:fs');

const dataDir = path.join(__dirname, '..', 'data');

fs.mkdirSync(dataDir, { recursive: true });

const jobsDb = new sqlite3.Database(
  path.join(dataDir, 'sba_jobs.db')
);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    jobsDb.run(sql, params, function (err) {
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
    jobsDb.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

async function initializeJobsDatabase() {
  await run('PRAGMA busy_timeout = 5000');
  await run('PRAGMA foreign_keys = ON');

  await run(`
    CREATE TABLE IF NOT EXISTS job_posts (
      id TEXT PRIMARY KEY NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      department TEXT NOT NULL,
      openings INTEGER NOT NULL CHECK (openings >= 0),
      experience TEXT NOT NULL,
      location TEXT NOT NULL,
      work_mode TEXT NOT NULL,
      employment_type TEXT NOT NULL,
      summary TEXT NOT NULL,
      responsibilities TEXT NOT NULL,
      preferred_skills TEXT NOT NULL,
      education TEXT NOT NULL,
      benefits TEXT NOT NULL,
      recruiter_email TEXT NOT NULL,
      status TEXT NOT NULL CHECK (
        status IN ('Open', 'Closed')
      ),
      source_managed INTEGER NOT NULL DEFAULT 0
        CHECK (source_managed IN (0, 1)),
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS job_source_snapshots (
      job_id TEXT PRIMARY KEY NOT NULL,
      source_json TEXT NOT NULL,
      synced_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (job_id) REFERENCES job_posts(id)
    )
  `);

  await run(`
    CREATE INDEX IF NOT EXISTS idx_job_posts_status
    ON job_posts(status)
  `);

  console.log('Separate SQLite3 jobs database initialized.');
}

module.exports = {
  jobsDb,
  run,
  all,
  initializeJobsDatabase
};