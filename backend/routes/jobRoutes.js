
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { run } = require('../config/database');

const router = express.Router();

const EXPERIENCE_OPTIONS = [
  'Fresher / Final-Year Student',
  '0–1 year',
  '2–3 years',
  '2–4 years',
  '3–5 years',
  '5+ years'
];

const jobLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions. Please try again later.'
  }
});

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

router.post('/', jobLimiter, async (req, res, next) => {
  try {
    const body = req.body || {};

    const jobId = clean(body.jobId);
    const jobSlug = clean(body.jobSlug);
    const jobTitle = clean(body.jobTitle);
    const fullName = clean(body.fullName);
    const email = clean(body.email).toLowerCase();
    const mobile = clean(body.mobile);
    const currentLocation = clean(body.currentLocation);
    const yearsOfExperience = clean(body.yearsOfExperience);
    const linkedinUrl = clean(body.linkedinUrl);
    const coverNote = clean(body.coverNote);
    const consent = body.consent === true;

    const errors = {};

    if (!jobId || jobId.length > 100) {
      errors.jobId = 'Invalid job ID.';
    }

    if (
      !jobSlug ||
      jobSlug.length > 150 ||
      !/^[a-z0-9-]+$/.test(jobSlug)
    ) {
      errors.jobSlug = 'Invalid job reference.';
    }

    if (!jobTitle || jobTitle.length > 200) {
      errors.jobTitle = 'Invalid job title.';
    }

    if (!fullName || fullName.length > 100) {
      errors.fullName = 'Enter a valid full name.';
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.email = 'Enter a valid email address.';
    }

    if (!/^\d{10}$/.test(mobile)) {
      errors.mobile = 'Enter a valid 10-digit mobile number.';
    }

    if (
      !currentLocation ||
      currentLocation.length > 150
    ) {
      errors.currentLocation = 'Enter a valid location.';
    }

    if (!EXPERIENCE_OPTIONS.includes(yearsOfExperience)) {
      errors.yearsOfExperience = 'Select valid experience.';
    }

    const linkedinPattern =
      /^https:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/in\/[a-z0-9_-]+\/?(?:\?[^\s]*)?$/i;

    if (
      linkedinUrl.length > 500 ||
      !linkedinPattern.test(linkedinUrl)
    ) {
      errors.linkedinUrl = 'Enter a valid LinkedIn profile URL.';
    }

    if (coverNote.length > 1000) {
      errors.coverNote = 'Cover note must not exceed 1000 characters.';
    }

    if (!consent) {
      errors.consent = 'Applicant consent is required.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors
      });
    }

    await run(`
      INSERT INTO job_applications (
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
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      jobId,
      jobSlug,
      jobTitle,
      fullName,
      email,
      mobile,
      currentLocation,
      yearsOfExperience,
      linkedinUrl,
      coverNote || null,
      1
    ]);

    return res.status(201).json({
      success: true,
      message: 'Your application details have been submitted successfully.'
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
