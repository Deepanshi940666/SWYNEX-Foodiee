
require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
}
});

transporter.verify()
  .then(() => {
    console.log("Gmail SMTP connection successful!");
  })
  .catch((error) => {
    console.error("Gmail SMTP Error:", error);
  });

module.exports = transporter;
