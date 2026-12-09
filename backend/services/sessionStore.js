
const session = require('express-session');
const { run, all } = require('../config/database');

const SESSION_DURATION = 30 * 60 * 1000;

class SQLiteSessionStore extends session.Store {
  async initialize() {
    await run(`
      CREATE TABLE IF NOT EXISTS admin_sessions (
        sid TEXT PRIMARY KEY,
        session_data TEXT NOT NULL,
        expires_at INTEGER NOT NULL
      )
    `);

    await run(`
      CREATE INDEX IF NOT EXISTS idx_session_expiry
      ON admin_sessions(expires_at)
    `);

    await this.cleanup();
  }

  get(sid, callback) {
    all(`
      SELECT session_data
      FROM admin_sessions
      WHERE sid = ? AND expires_at > ?
    `, [sid, Date.now()])
      .then(rows => {
        const data = rows.length
          ? JSON.parse(rows[0].session_data)
          : null;

        callback(null, data);
      })
      .catch(callback);
  }

  set(sid, sessionData, callback = () => {}) {
    const expiresAt = sessionData.cookie?.expires
      ? new Date(sessionData.cookie.expires).getTime()
      : Date.now() + SESSION_DURATION;

    run(`
      INSERT INTO admin_sessions
        (sid, session_data, expires_at)
      VALUES (?, ?, ?)
      ON CONFLICT(sid) DO UPDATE SET
        session_data = excluded.session_data,
        expires_at = excluded.expires_at
    `, [
      sid,
      JSON.stringify(sessionData),
      expiresAt
    ])
      .then(() => callback(null))
      .catch(callback);
  }

  destroy(sid, callback = () => {}) {
    run(`
      DELETE FROM admin_sessions
      WHERE sid = ?
    `, [sid])
      .then(() => callback(null))
      .catch(callback);
  }

  touch(sid, sessionData, callback = () => {}) {
    const expiresAt = sessionData.cookie?.expires
      ? new Date(sessionData.cookie.expires).getTime()
      : Date.now() + SESSION_DURATION;

    run(`
      UPDATE admin_sessions
      SET expires_at = ?, session_data = ?
      WHERE sid = ? AND expires_at > ?
    `, [
      expiresAt,
      JSON.stringify(sessionData),
      sid,
      Date.now()
    ])
      .then(() => callback(null))
      .catch(callback);
  }

  async cleanup() {
    return run(`
      DELETE FROM admin_sessions
      WHERE expires_at <= ?
    `, [Date.now()]);
  }
}

module.exports = SQLiteSessionStore;
