const sqlite3 = require('sqlite3').verbose();
const path = require('node:path');

const dataDir = path.join(__dirname, '..', 'data');

const privateDbPath = path.join(dataDir, 'sba.db');
const jobsDbPath = path.join(dataDir, 'sba_jobs.db');

function openDatabase() {
  return new Promise((resolve, reject) => {
    const connection = new sqlite3.Database(
      privateDbPath,
      sqlite3.OPEN_READWRITE,
      error => {
        if (error) return reject(error);
        resolve(connection);
      }
    );
  });
}

function execute(connection, sql, params = []) {
  return new Promise((resolve, reject) => {
    connection.run(sql, params, function (error) {
      if (error) return reject(error);

      resolve({
        changes: this.changes,
        lastID: this.lastID
      });
    });
  });
}

function closeDatabase(connection) {
  return new Promise((resolve, reject) => {
    connection.close(error => {
      if (error) return reject(error);
      resolve();
    });
  });
}

async function saveJobApplication(application) {
  const connection = await openDatabase();
  let transactionStarted = false;

  try {
    await execute(
      connection,
      'PRAGMA busy_timeout = 5000'
    );

    await execute(
      connection,
      'PRAGMA foreign_keys = ON'
    );

    await execute(
      connection,
      'PRAGMA secure_delete = ON'
    );

    await execute(
      connection,
      'ATTACH DATABASE ? AS jobs',
      [jobsDbPath]
    );

    await execute(
      connection,
      'BEGIN IMMEDIATE TRANSACTION'
    );

    transactionStarted = true;

    const result = await execute(connection, `
      INSERT INTO main.job_applications (
        job_id,
        job_slug,
        job_title,
        full_name,
        email,
        mobile,
        current_location,
        years_of_experience,
        linkedin_url,
        cover_note,
        consent
      )
      SELECT
        id,
        slug,
        title,
        ?, ?, ?, ?, ?, ?, ?, 1
      FROM jobs.job_posts
      WHERE id = ?
        AND slug = ?
        AND status = 'Open'
        AND openings > 0
    `, [
      application.fullName,
      application.email,
      application.mobile,
      application.currentLocation,
      application.yearsOfExperience,
      application.linkedinUrl,
      application.coverNote || null,
      application.jobId,
      application.jobSlug
    ]);

    await execute(connection, 'COMMIT');

    transactionStarted = false;

    return result.changes === 1;

  } catch (error) {
    if (transactionStarted) {
      try {
        await execute(connection, 'ROLLBACK');
      } catch {
        // Closing the connection also releases the transaction.
      }
    }

    throw error;

  } finally {
    await closeDatabase(connection);
  }
}

module.exports = {
  saveJobApplication
};