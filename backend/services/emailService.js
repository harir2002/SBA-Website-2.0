const nodemailer = require('nodemailer');

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function sendContactEmail(enquiry) {
  // Disable real email delivery until credentials are available
  if (process.env.EMAIL_ENABLED !== 'true') {
    console.log('Email notifications are disabled.');
    return { sent: false, disabled: true };
  }

  const requiredVariables = [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'EMAIL_FROM',
    'EMAIL_TO'
  ];

  if (requiredVariables.some(key => !process.env[key])) {
    throw new Error('Email configuration is incomplete.');
  }

  const port = Number(process.env.SMTP_PORT);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });

  const {
    name,
    email,
    phoneCode,
    phone,
    company,
    message,
    source
  } = enquiry;

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata'
  });

  const mailOptions = {
    from: {
      name: 'SBA Info Solutions',
      address: process.env.EMAIL_FROM
    },

    to: process.env.EMAIL_TO,

    replyTo: {
      address: email
    },

    subject: 'New Website Enquiry | SBA Info Solutions',

    text: `
New Website Enquiry

Name: ${name}
Email: ${email}
Phone: ${phoneCode} ${phone}
Company: ${company || 'Not provided'}
Source: ${source}
Submitted: ${submittedAt} IST

Message:
${message}
    `,

    html: `
      <div style="font-family:Arial,sans-serif;
                  max-width:600px;
                  margin:auto;
                  border:1px solid #dddddd;">

        <div style="background:#c8102e;
                    padding:20px;
                    color:#ffffff;">
          <h2 style="margin:0;">SBA Info Solutions</h2>
          <p>New Website Enquiry</p>
        </div>

        <div style="padding:24px;
                    background:#ffffff;
                    color:#111111;">

          <h3>Customer Details</h3>

          <p><strong>Name:</strong>
            ${escapeHtml(name)}</p>

          <p><strong>Email:</strong>
            ${escapeHtml(email)}</p>

          <p><strong>Phone:</strong>
            ${escapeHtml(phoneCode)} ${escapeHtml(phone)}</p>

          <p><strong>Company:</strong>
            ${escapeHtml(company || 'Not provided')}</p>

          <p><strong>Source:</strong>
            ${escapeHtml(source)}</p>

          <p><strong>Submitted:</strong>
            ${escapeHtml(submittedAt)} IST</p>

          <h3>Enquiry Message</h3>

          <div style="background:#f5f5f5;
                      padding:16px;
                      border-left:4px solid #c8102e;">
            ${escapeHtml(message).replace(/\r?\n/g, '<br>')}
          </div>

          <p>Click Reply to respond directly to the customer.</p>

        </div>

        <div style="background:#111111;
                    color:#ffffff;
                    padding:15px;
                    text-align:center;
                    font-size:12px;">
          SBA Info Solutions | Website Enquiry Notification
        </div>

      </div>
    `
  };

  const result = await transporter.sendMail(mailOptions);

  if (!result.accepted || result.accepted.length === 0) {
    throw new Error('Email was not accepted.');
  }

  return { sent: true };
}

module.exports = { sendContactEmail };