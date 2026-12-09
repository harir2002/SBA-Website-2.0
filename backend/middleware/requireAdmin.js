
const { all } = require('../config/database');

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
      'SELECT id, username FROM admins WHERE id = ?',
      [req.session.adminId]
    );

    if (admins.length === 0) {
      return req.session.destroy(() => {
        res.status(401).json({
          success: false,
          message: 'Invalid administrator session.'
        });
      });
    }

    req.admin = admins[0];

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
