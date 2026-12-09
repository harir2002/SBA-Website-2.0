
const { run } = require('../config/database');

const CLEANUP_INTERVAL_MS = 60 * 1000;

let cleanupTimer = null;
let cleanupRunning = false;

async function deleteExpiredRecords() {
  if (cleanupRunning) return;

  cleanupRunning = true;

  try {
    const contacts = await run(`
      DELETE FROM contact_enquiries
      WHERE expires_at <= datetime('now')
    `);

    const applications = await run(`
      DELETE FROM job_applications
      WHERE expires_at <= datetime('now')
    `);

    const sessions = await run(`
      DELETE FROM admin_sessions
      WHERE expires_at <= ?
    `, [Date.now()]);

    return {
      deletedContacts: contacts.changes,
      deletedApplications: applications.changes,
      deletedSessions: sessions.changes
    };

  } finally {
    cleanupRunning = false;
  }
}

async function startRetentionCleanup() {
  if (cleanupTimer) return;

  await deleteExpiredRecords();

  cleanupTimer = setInterval(() => {
    deleteExpiredRecords().catch(() => {
      console.error('Scheduled retention cleanup failed.');
    });
  }, CLEANUP_INTERVAL_MS);

  console.log('90-day retention cleanup started.');
}

function stopRetentionCleanup() {
  if (cleanupTimer) {
    clearInterval(cleanupTimer);
    cleanupTimer = null;
  }
}

module.exports = {
  deleteExpiredRecords,
  startRetentionCleanup,
  stopRetentionCleanup
};
