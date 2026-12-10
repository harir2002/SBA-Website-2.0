const express = require('express');
const { randomUUID } = require('node:crypto');
const { run, all } = require('../config/jobsDatabase');

const publicRouter = express.Router();

const fields = {
  title: 'title',
  department: 'department',
  openings: 'openings',
  experience: 'experience',
  location: 'location',
  workMode: 'work_mode',
  employmentType: 'employment_type',
  summary: 'summary',
  responsibilities: 'responsibilities',
  preferredSkills: 'preferred_skills',
  education: 'education',
  benefits: 'benefits',
  recruiterEmail: 'recruiter_email',
  status: 'status'
};

const arrayFields = [
  'responsibilities',
  'preferredSkills'
];

function serializeJob(row, admin = false) {
  const job = {
    id: row.id,
    slug: row.slug
  };

  for (const [key, column] of Object.entries(fields)) {
    job[key] = arrayFields.includes(key)
      ? JSON.parse(row[column])
      : row[column];
  }

  job.applyUrl = `/careers/${row.slug}#apply`;

  if (admin) {
    job.version = row.version;
    job.sourceManaged = row.source_managed === 1;
    job.createdAt = row.created_at;
    job.updatedAt = row.updated_at;
  }

  return job;
}

function validateJob(body) {
  const data = {};
  const errors = {};

  const limits = {
    title: 200,
    department: 100,
    experience: 150,
    location: 150,
    workMode: 100,
    employmentType: 100,
    summary: 5000,
    education: 2000,
    benefits: 2000,
    recruiterEmail: 254
  };

  for (const key of Object.keys(fields)) {
    const value = body[key];

    if (key === 'openings') {
      if (!Number.isSafeInteger(value) ||
          value < 0 || value > 10000) {
        errors[key] = 'Enter a valid number of openings.';
      } else {
        data[key] = value;
      }

    } else if (key === 'status') {
      if (!['Open', 'Closed'].includes(value)) {
        errors[key] = 'Select Open or Closed.';
      } else {
        data[key] = value;
      }

    } else if (arrayFields.includes(key)) {
      if (!Array.isArray(value) ||
          value.length === 0 ||
          value.length > 50 ||
          !value.every(v =>
            typeof v === 'string' &&
            v.trim() &&
            v.length <= 1000
          )) {
        errors[key] = 'Enter valid list items.';
      } else {
        data[key] = value.map(v => v.trim());
      }

    } else {
      if (typeof value !== 'string' ||
          !value.trim() ||
          value.length > limits[key]) {
        errors[key] = `Enter valid ${key}.`;
      } else {
        data[key] = value.trim();
      }
    }
  }

  if (data.recruiterEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        data.recruiterEmail
      )) {
    errors.recruiterEmail = 'Enter a valid email.';
  }

  if (data.status === 'Open' && data.openings === 0) {
    errors.openings = 'Open jobs require at least one vacancy.';
  }

  return { data, errors };
}

function encode(key, value) {
  return arrayFields.includes(key)
    ? JSON.stringify(value)
    : value;
}

function slugify(title) {
  return title.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100)
    .replace(/-+$/g, '');
}

publicRouter.get('/', async (req, res, next) => {
  try {
    const rows = await all(`
      SELECT * FROM job_posts
      WHERE status = 'Open' AND openings > 0
      ORDER BY rowid
    `);

    res.json({
      success: true,
      jobs: rows.map(row => serializeJob(row))
    });
  } catch (error) {
    next(error);
  }
});

publicRouter.get('/:slug', async (req, res, next) => {
  try {
    const [row] = await all(`
      SELECT * FROM job_posts
      WHERE slug = ?
        AND status = 'Open'
        AND openings > 0
    `, [req.params.slug]);

    if (!row) {
      return res.status(404).json({
        success: false,
        message: 'Job vacancy not found.'
      });
    }

    res.json({
      success: true,
      job: serializeJob(row)
    });

  } catch (error) {
    next(error);
  }
});

function registerAdminJobRoutes(
  router,
  requireAdmin,
  requireCsrf
) {
  router.get('/jobs', requireAdmin,
    async (req, res, next) => {
      try {
        const rows = await all(`
          SELECT * FROM job_posts
          ORDER BY rowid
        `);

        res.json({
          success: true,
          jobs: rows.map(row => serializeJob(row, true))
        });

      } catch (error) {
        next(error);
      }
    }
  );

  router.post('/jobs', requireAdmin, requireCsrf,
    async (req, res, next) => {
      try {
        const { data, errors } = validateJob(
          req.body || {}
        );

        if (Object.keys(errors).length) {
          return res.status(400).json({
            success: false,
            message: 'Please correct the job details.',
            errors
          });
        }

        const slug = slugify(data.title);

        if (!slug) {
          return res.status(400).json({
            success: false,
            message: 'Unable to generate a valid job URL.'
          });
        }

        const id = randomUUID();
        const keys = Object.keys(fields);
        const columns = keys.map(key => fields[key]);
        const values = keys.map(
          key => encode(key, data[key])
        );

        await run(`
          INSERT INTO job_posts (
            id, slug, ${columns.join(', ')},
            source_managed
          )
          VALUES (
            ?, ?, ${keys.map(() => '?').join(', ')}, 0
          )
        `, [id, slug, ...values]);

        const [row] = await all(
          'SELECT * FROM job_posts WHERE id = ?',
          [id]
        );

        res.status(201).json({
          success: true,
          message: 'Job post created successfully.',
          job: serializeJob(row, true)
        });

      } catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT') {
          return res.status(409).json({
            success: false,
            message: 'A job with this URL already exists.'
          });
        }

        next(error);
      }
    }
  );

  router.patch('/jobs/:id',
    requireAdmin,
    requireCsrf,
    async (req, res, next) => {
      try {
        const body = req.body || {};

        if (!Number.isSafeInteger(body.version) ||
            body.version < 1) {
          return res.status(400).json({
            success: false,
            message: 'A valid job version is required.'
          });
        }

        const [existing] = await all(
          'SELECT * FROM job_posts WHERE id = ?',
          [req.params.id]
        );

        if (!existing) {
          return res.status(404).json({
            success: false,
            message: 'Job post not found.'
          });
        }

        if (existing.version !== body.version) {
          return res.status(409).json({
            success: false,
            message: 'Job was modified. Refresh and try again.'
          });
        }

        const merged = serializeJob(existing);

        for (const key of Object.keys(fields)) {
          if (Object.hasOwn(body, key)) {
            merged[key] = body[key];
          }
        }

        const { data, errors } = validateJob(merged);

        if (Object.keys(errors).length) {
          return res.status(400).json({
            success: false,
            message: 'Please correct the job details.',
            errors
          });
        }

        const keys = Object.keys(fields);

        const assignments = keys.map(
          key => `${fields[key]} = ?`
        );

        const values = keys.map(
          key => encode(key, data[key])
        );

        const result = await run(`
          UPDATE job_posts
          SET ${assignments.join(', ')},
              version = version + 1,
              updated_at = CURRENT_TIMESTAMP
          WHERE id = ? AND version = ?
        `, [
          ...values,
          req.params.id,
          body.version
        ]);

        if (result.changes !== 1) {
          return res.status(409).json({
            success: false,
            message: 'Job was modified. Refresh and try again.'
          });
        }

        const [row] = await all(
          'SELECT * FROM job_posts WHERE id = ?',
          [req.params.id]
        );

        res.json({
          success: true,
          message: 'Job post updated successfully.',
          job: serializeJob(row, true)
        });

      } catch (error) {
        next(error);
      }
    }
  );
}

module.exports = {
  publicRouter,
  registerAdminJobRoutes
};