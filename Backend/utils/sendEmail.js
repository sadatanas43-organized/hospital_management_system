/**
 * ============================================================================
 *  utils/sendEmail.js
 * ============================================================================
 *  Centralises all outgoing email logic (used by the "forgot password" and
 *  "send credentials" features in controllers/admin.controller.js).
 *
 *  IMPORTANT SECURITY NOTE:
 *  The original version of this project had the Gmail address and app
 *  password typed directly into the route file. That is a serious security
 *  problem - anyone who can read the source code (e.g. on GitHub) could log
 *  in to that mailbox. We fixed this by moving both values into the .env
 *  file, which is never committed to version control (see .gitignore).
 * ============================================================================
 */

// "nodemailer" is the library that actually connects to an email provider
// (Gmail, in this case) and sends messages on our behalf.
const nodemailer = require("nodemailer");

/**
 * sendEmail({ to, subject, text })
 * -----------------------------------------------------------------------
 * @param {Object} options
 * @param {String} options.to      - recipient's email address
 * @param {String} options.subject - email subject line
 * @param {String} options.text    - plain-text email body
 *
 * @returns {Promise<Object>} resolves with nodemailer's "info" object on
 *                             success, or rejects with the error on failure.
 */
const sendEmail = ({ to, subject, text }) => {
  // A "transporter" is nodemailer's term for "the connection we use to
  // send mail". Here we tell it to use Gmail's SMTP servers, and we
  // authenticate with credentials pulled from environment variables
  // instead of being hard-coded in the source.
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // your Gmail address, set in .env
      pass: process.env.EMAIL_PASS, // a Gmail "App Password", set in .env
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  };

  // We wrap nodemailer's callback-based API in a Promise so that the
  // calling controller can simply "await sendEmail(...)" like any other
  // async function, instead of dealing with callbacks.
  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return reject(error);
      }
      resolve(info);
    });
  });
};

module.exports = sendEmail;
