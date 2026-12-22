const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const Otp = require("../models/otp");
const transporter = require("../config/email");

const hash = (v) => crypto.createHash("sha256").update(String(v)).digest("hex");
const clean = (e) => (typeof e === "string" ? e.trim().toLowerCase() : "");
const fail = (res, err) => {
  console.error("Password error:", err);
  res.status(500).json({ message: "Something went wrong" });
};

// 1. OTP send karna
exports.forgotPassword = async (req, res) => {
  const message = "If this email is registered, an OTP has been sent.";
  try {
    const email = clean(req.body?.email);
    if (!email || !(await User.exists({ email }))) return res.json({ message });

    const recent = await Otp.exists({ email, createdAt: { $gt: Date.now() - 60000 } });
    if (recent) return res.json({ message });

    const otp = crypto.randomInt(100000, 1000000).toString();
    await Otp.deleteMany({ email });
    await Otp.create({ email, otpHash: hash(otp), expiresAt: Date.now() + 5 * 60000 });
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "FoodieHub Password OTP",
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
    });
    res.json({ message });
  } catch (err) { fail(res, err); }
};

// 2. OTP verify karna
exports.verifyOtp = async (req, res) => {
  try {
    const email = clean(req.body?.email);
    const record = await Otp.findOneAndUpdate(
      { email, expiresAt: { $gt: Date.now() }, attempts: { $lt: 5 } },
      { $inc: { attempts: 1 } }
    );
    if (!record || record.otpHash !== hash(req.body?.otp))
      return res.status(400).json({ message: "Invalid or expired OTP" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    await User.updateOne({ email }, {
      resetPasswordToken: hash(resetToken),
      resetPasswordExpire: Date.now() + 10 * 60000,
    });
    await Otp.deleteMany({ email });
    res.json({ resetToken });
  } catch (err) { fail(res, err); }
};

// 3. making new password
exports.resetPassword = async (req, res) => {
  try {
    const { resetToken, password, confirmPassword } = req.body || {};
    if (!password || password !== confirmPassword)
      return res.status(400).json({ message: "Passwords do not match" });

    const user = await User.findOne({
      resetPasswordToken: hash(resetToken),
      resetPasswordExpire: { $gt: Date.now() },
    });
    if (!user) return res.status(400).json({ message: "Session expired, try again" });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    res.json({ message: "Password updated" });
  } catch (err) { fail(res, err); }
};