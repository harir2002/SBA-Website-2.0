const { all } = require('../config/database');
const { createHash } = require('node:crypto');

async function requireAdmin(req, res, next) {
  res.set('Cache-Control', 'no-store');

  if (!req.session?.adminId) {
    return res.status(401).json({
      success: false,
      message: 'Administrator login required.'
    });
  }

  try {
    const admins = await all(
      'SELECT id, username, password_hash FROM admins WHERE id = ?',
      [req.session.adminId]
    );

    const admin = admins[0];

    const version = admin
      ? createHash('sha256')
          .update(JSON.stringify([admin.username, admin.password_hash]))
          .digest('hex')
      : null;

    if (
      !admin ||
      !req.session.credentialVersion ||
      req.session.credentialVersion !== version
    ) {
      return req.session.destroy(() => {
        res.status(401).json({
          success: false,
          message: 'Session expired. Please sign in again.'
        });
      });
    }

    req.admin = {
      id: admin.id,
      username: admin.username
    };

    next();
  } catch {
    console.error('Administrator authentication failed.');

    return res.status(500).json({
      success: false,
      message: 'Unable to verify administrator access.'
    });
  }
}

module.exports = requireAdmin;