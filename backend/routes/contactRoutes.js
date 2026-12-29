
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { run } = require('../config/database');
const { sendContactEmail } = require('../services/emailService');

const router = express.Router();

const PHONE_CODES = [
  '+91', '+971', '+966', '+65',
  '+1', '+44', '+61'
];

const SOURCES = ['contact', 'home', 'footer'];

const contactLimiter = rateLimit({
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

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const body = req.body || {};

    const name = clean(body.name);
    const email = clean(body.email).toLowerCase();
    const phoneCode = clean(body.phoneCode) || '+91';
    const phone = clean(body.phone);
    const company = clean(body.company);
    const message = clean(body.message);
    const source = clean(body.source);

    const errors = {};

    if (body.website) {
      return res.status(400).json({
        success: false,
        message: 'Invalid submission.'
      });
    }

    if (!name || name.length > 100) {
      errors.name = 'Enter a valid name.';
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.email = 'Enter a valid email address.';
    }

    if (!PHONE_CODES.includes(phoneCode)) {
      errors.phoneCode = 'Invalid country code.';
    }

    const phonePattern = phoneCode === '+91'
      ? /^\d{10}$/
      : /^\d{7,14}$/;

    if (!phonePattern.test(phone)) {
      errors.phone = 'Enter a valid phone number.';
    }

    if (!SOURCES.includes(source)) {
      errors.source = 'Invalid form source.';
    }

    if (
      ['home', 'footer'].includes(source) &&
      !company
    ) {
      errors.company = 'Company name is required.';
    }

    if (company.length > 200) {
      errors.company = 'Company name is too long.';
    }

    if (!message || message.length > 5000) {
      errors.message = 'Enter a message of up to 5000 characters.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors
      });
    }

    await run(`
      INSERT INTO contact_enquiries
      (
        full_name,
        email,
        phone_code,
        phone,
        company,
        message,
        source
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      name,
      email,
      phoneCode,
      phone,
      company || null,
      message,
      source
    ]);

        // Send email notification after successful database storage
    try {
      const emailResult = await sendContactEmail({
        name,
        email,
        phoneCode,
        phone,
        company,
        message,
        source
      });

      if (emailResult.sent) {
        console.log('Contact enquiry email accepted by SMTP.');
      }
    } catch {
      console.error(
        'Email notification failed. Enquiry saved successfully.'
      );
    }

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully.'
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
