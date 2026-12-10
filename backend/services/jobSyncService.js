const path = require('node:path');
const { pathToFileURL } = require('node:url');
const {
  jobsDb,
  run,
  all,
  initializeJobsDatabase
} = require('../config/jobsDatabase');

const fields = {
  slug: 'slug',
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

const arrayFields = ['responsibilities', 'preferredSkills'];

function normalizeJob(job) {
  const result = { id: job.id };

  if (typeof job.id !== 'string' ||
      !/^[a-z0-9-]+$/.test(job.id)) {
    throw new Error('Invalid job ID');
  }

  for (const key of Object.keys(fields)) {
    const value = job[key];

    if (arrayFields.includes(key)) {
      if (!Array.isArray(value) ||
          !value.every(v => typeof v === 'string')) {
        throw new Error(`Invalid ${key}: ${job.id}`);
      }
    } else if (key === 'openings') {
      if (!Number.isSafeInteger(value) || value < 0) {
        throw new Error(`Invalid openings: ${job.id}`);
      }
    } else if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`Invalid ${key}: ${job.id}`);
    }

    result[key] = value;
  }

  if (!['Open', 'Closed'].includes(result.status)) {
    throw new Error(`Invalid status: ${job.id}`);
  }

  if (!/^[a-z0-9-]+$/.test(result.slug)) {
    throw new Error(`Invalid slug: ${job.id}`);
  }

  return result;
}

function encode(key, value) {
  return arrayFields.includes(key)
    ? JSON.stringify(value)
    : value;
}

function decode(key, value) {
  return arrayFields.includes(key)
    ? JSON.parse(value)
    : value;
}

function equal(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

async function saveSnapshot(job) {
  await run(`
    INSERT INTO job_source_snapshots
      (job_id, source_json)
    VALUES (?, ?)
    ON CONFLICT(job_id) DO UPDATE SET
      source_json = excluded.source_json,
      synced_at = CURRENT_TIMESTAMP
  `, [job.id, JSON.stringify(job)]);
}

async function syncJobs() {
  const sourcePath = path.resolve(
    __dirname,
    '../../frontend/src/data/careers/jobs.js'
  );

  const { JOBS } = await import(
    pathToFileURL(sourcePath).href
  );

  if (!Array.isArray(JOBS) || JOBS.length === 0) {
    throw new Error('Empty or invalid source catalogue.');
  }

  const sourceJobs = JOBS.map(normalizeJob);
  const ids = new Set(sourceJobs.map(job => job.id));
  const slugs = new Set(sourceJobs.map(job => job.slug));

  if (ids.size !== sourceJobs.length ||
      slugs.size !== sourceJobs.length) {
    throw new Error('Duplicate source job ID or slug.');
  }

  const results = {
    imported: 0,
    updated: 0,
    unchanged: 0,
    closed: 0
  };

  await run('BEGIN IMMEDIATE TRANSACTION');

  try {
    for (const job of sourceJobs) {
      const [existing] = await all(`
        SELECT p.*, s.source_json
        FROM job_posts p
        LEFT JOIN job_source_snapshots s
          ON s.job_id = p.id
        WHERE p.id = ?
      `, [job.id]);

      if (!existing) {
        const keys = Object.keys(fields);
        const columns = keys.map(key => fields[key]);
        const values = keys.map(
          key => encode(key, job[key])
        );

        await run(`
          INSERT INTO job_posts
            (id, ${columns.join(', ')}, source_managed)
          VALUES
            (?, ${keys.map(() => '?').join(', ')}, 1)
        `, [job.id, ...values]);

        await saveSnapshot(job);
        results.imported++;
        continue;
      }

      if (!existing.source_managed ||
          !existing.source_json) {
        throw new Error(
          `Source ID conflicts with existing HR job: ${job.id}`
        );
      }

      const previous = JSON.parse(existing.source_json);

      if (previous.removed === true) {
        throw new Error(
          `Previously removed source job requires review: ${job.id}`
        );
      }

      const updates = [];
      const values = [];

      for (const key of Object.keys(fields)) {
        const current = decode(
          key, existing[fields[key]]
        );

        if (equal(previous[key], job[key])) {
          continue;
        }

        if (key === 'slug') {
          throw new Error(
            `Source slug change requires review: ${job.id}`
          );
        }

        if (!equal(current, previous[key]) &&
            !equal(current, job[key])) {
          throw new Error(
            `Synchronization conflict: ${job.id}, field ${key}`
          );
        }

        if (!equal(current, job[key])) {
          updates.push(`${fields[key]} = ?`);
          values.push(encode(key, job[key]));
        }
      }

      if (updates.length) {
        await run(`
          UPDATE job_posts
          SET ${updates.join(', ')},
              version = version + 1,
              updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `, [...values, job.id]);

        results.updated++;
      } else {
        results.unchanged++;
      }

      if (!equal(previous, job)) {
        await saveSnapshot(job);
      }
    }

    const managedJobs = await all(`
      SELECT p.id, p.status, s.source_json
      FROM job_posts p
      JOIN job_source_snapshots s ON s.job_id = p.id
      WHERE p.source_managed = 1
    `);

    for (const existing of managedJobs) {
      if (ids.has(existing.id)) continue;

      const previous = JSON.parse(existing.source_json);

      if (previous.removed === true) continue;

      if (existing.status !== previous.status &&
          existing.status !== 'Closed') {
        throw new Error(
          `Source removal conflict: ${existing.id}`
        );
      }

      if (existing.status !== 'Closed') {
        await run(`
          UPDATE job_posts
          SET status = 'Closed',
              version = version + 1,
              updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `, [existing.id]);

        results.closed++;
      }

      await saveSnapshot({
        ...previous,
        removed: true
      });
    }

    await run('COMMIT');
    return results;

  } catch (error) {
    await run('ROLLBACK');
    throw error;
  }
}

module.exports = { syncJobs };

if (require.main === module) {
  (async () => {
    try {
      await initializeJobsDatabase();

      const results = await syncJobs();

      console.log('Job synchronization completed.');
      console.table([results]);

      const jobs = await all(`
        SELECT id, title, openings, status, version
        FROM job_posts
        ORDER BY rowid
      `);

      console.table(jobs);

      console.log('Total jobs:', jobs.length);
      console.log(
        'Total open vacancies:',
        jobs.filter(j => j.status === 'Open')
            .reduce((n, j) => n + j.openings, 0)
      );

    } catch (error) {
      console.error('Job synchronization failed:', error.message);
      process.exitCode = 1;
    } finally {
      jobsDb.close();
    }
  })();
}