
require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const ConnectDB = require("../src/db/db");

async function checkAdmin() {
  try {
    await ConnectDB();

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

    const user = await User.findOne({ email });

    if (!user) {
      console.log("Admin email not found in database.");
      return;
    }

    console.log("Account found:", user.email);
    console.log("Stored role:", user.role);

    const passwordMatches = await bcrypt.compare(
      process.env.ADMIN_PASSWORD,
      user.password
    );

    console.log("Password matches .env:", passwordMatches);

  } catch (error) {
    console.log("Verification error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

checkAdmin();
