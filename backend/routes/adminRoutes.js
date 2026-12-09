
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { randomBytes, timingSafeEqual } = require('node:crypto');

const { all } = require('../config/database');
const {
  hashPassword,
  verifyPassword
} = require('../services/passwordService');

const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

const dummyHash = hashPassword(
  randomBytes(32).toString('hex')
);

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: 'Too many login attempts. Try again later.'
  }
});

// Reject non-JSON state-changing requests.
router.use((req, res, next) => {
  if (
    req.method === 'POST' &&
    !req.is('application/json')
  ) {
    return res.status(415).json({
      success: false,
      message: 'JSON request required.'
    });
  }

  next();
});

// Administrator login
router.post('/login', loginLimiter, async (req, res) => {
  const username = typeof req.body?.username === 'string'
    ? req.body.username.trim().toLowerCase()
    : '';

  const password = req.body?.password;

  if (
    !/^[a-z0-9_-]{4,50}$/.test(username) ||
    typeof password !== 'string' ||
    password.length < 12 ||
    password.length > 128
  ) {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password.'
    });
  }

  try {
    const admins = await all(`
      SELECT id, username, password_hash
      FROM admins
      WHERE username = ?
    `, [username]);

    const admin = admins[0];

    const valid = await verifyPassword(
      password,
      admin ? admin.password_hash : await dummyHash
    );

    if (!admin || !valid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password.'
      });
    }

    // Prevent session fixation.
    req.session.regenerate(error => {
      if (error) {
        return res.status(500).json({
          success: false,
          message: 'Unable to create login session.'
        });
      }

      req.session.adminId = admin.id;

      req.session.csrfToken =
        randomBytes(32).toString('hex');

      req.session.save(error => {
        if (error) {
          return res.status(500).json({
            success: false,
            message: 'Unable to save login session.'
          });
        }

        return res.json({
          success: true,
          message: 'Login successful.',
          admin: {
            id: admin.id,
            username: admin.username
          },
          csrfToken: req.session.csrfToken
        });
      });
    });

  } catch {
    console.error('Administrator login failed.');

    return res.status(500).json({
      success: false,
      message: 'Unable to complete login.'
    });
  }
});

// Verify current administrator session
router.get('/me', requireAdmin, (req, res) => {
  res.json({
    success: true,
    admin: req.admin,
    csrfToken: req.session.csrfToken
  });
});

// CSRF protection for authenticated requests
function requireCsrf(req, res, next) {
  const received = req.get('X-CSRF-Token') || '';
  const expected = req.session?.csrfToken || '';

  if (
    !/^[a-f0-9]{64}$/.test(received) ||
    !/^[a-f0-9]{64}$/.test(expected) ||
    !timingSafeEqual(
      Buffer.from(received),
      Buffer.from(expected)
    )
  ) {
    return res.status(403).json({
      success: false,
      message: 'Invalid security token.'
    });
  }

  next();
}

// Administrator logout
router.post(
  '/logout',
  requireAdmin,
  requireCsrf,
  (req, res) => {
    req.session.destroy(error => {
      if (error) {
        return res.status(500).json({
          success: false,
          message: 'Unable to complete logout.'
        });
      }

      res.clearCookie('sba.admin.sid', {
        path: '/api/admin',
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production'
      });

      return res.json({
        success: true,
        message: 'Logout successful.'
      });
    });
  }
);


// Protected contact enquiry retrieval
router.get('/contacts', requireAdmin, async (req, res) => {
  const source = req.query.source || 'all';

  const allowedSources = [
    'all',
    'contact',
    'home',
    'footer'
  ];

  if (!allowedSources.includes(source)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid contact source.'
    });
  }

  try {
    let sql = `
      SELECT
        id,
        full_name,
        email,
        phone_code,
        phone,
        company,
        message,
        source,
        created_at,
        expires_at
      FROM contact_enquiries
      WHERE expires_at > CURRENT_TIMESTAMP
    `;

    const params = [];

    if (source !== 'all') {
      sql += ' AND source = ?';
      params.push(source);
    }

    sql += ' ORDER BY created_at DESC, id DESC';

    const contacts = await all(sql, params);

    return res.json({
      success: true,
      total: contacts.length,
      contacts
    });

  } catch {
    console.error('Contact retrieval failed.');

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve contact enquiries.'
    });
  }
});

// Protected job application retrieval
router.get('/applications', requireAdmin, async (req, res) => {
  try {
    const applications = await all(`
      SELECT
        id,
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
        consent,
        created_at,
        expires_at
      FROM job_applications
      WHERE expires_at > CURRENT_TIMESTAMP
      ORDER BY created_at DESC, id DESC
    `);

    return res.json({
      success: true,
      total: applications.length,
      applications
    });

  } catch {
    console.error('Job application retrieval failed.');

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve job applications.'
    });
  }
});

// Protected administrator dashboard statistics
router.get('/stats', requireAdmin, async (req, res) => {
  try {
    const rows = await all(`
      SELECT
        (
          SELECT COUNT(*)
          FROM contact_enquiries
          WHERE expires_at > CURRENT_TIMESTAMP
        ) AS total_contacts,

        (
          SELECT COUNT(*)
          FROM contact_enquiries
          WHERE source = 'contact'
          AND expires_at > CURRENT_TIMESTAMP
        ) AS contact_page,

        (
          SELECT COUNT(*)
          FROM contact_enquiries
          WHERE source = 'home'
          AND expires_at > CURRENT_TIMESTAMP
        ) AS home_page,

        (
          SELECT COUNT(*)
          FROM contact_enquiries
          WHERE source = 'footer'
          AND expires_at > CURRENT_TIMESTAMP
        ) AS footer,

        (
          SELECT COUNT(*)
          FROM job_applications
          WHERE expires_at > CURRENT_TIMESTAMP
        ) AS total_applications
    `);

    return res.json({
      success: true,
      stats: rows[0],
      retentionDays: 90
    });

  } catch {
    console.error('Dashboard statistics retrieval failed.');

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve dashboard statistics.'
    });
  }
});

module.exports = router;
