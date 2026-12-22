// Transporter decide karta hai ki email kis service ke through send hogi.

require("dotenv").config();
const nodemailer = require("nodemailer");

module.exports = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});