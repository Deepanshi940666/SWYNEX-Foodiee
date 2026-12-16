const nodemailer = require("nodemailer");

// Transporter decide karta hai ki email kis service ke through send hogi.

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

module.exports = transporter;