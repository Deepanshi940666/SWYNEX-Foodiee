const crypto = require("crypto");
const bcrypt = require("bcryptjs"); // use "bcrypt" if that's what you installed
const User = require("../models/user");
const transporter = require("../config/email"); // path of your file

const hash = (token) => crypto.createHash("sha256").update(token).digest("hex");

exports.forgotPassword = async (req, res) => {
    try {
        const user = await User.findOne({ email: String(req.body.email) });

        if (user) {
            const token = crypto.randomBytes(32).toString("hex");
            user.resetToken = hash(token);
            user.resetTokenExpire = Date.now() + 15 * 60 * 1000;
            await user.save();

            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: "FoodieHub password reset",
                text: `Reset your password (valid for 15 minutes): ${process.env.CLIENT_URL}/reset-password/${token}`
            });
        }

        res.json({ message: "If this email is registered, a reset link has been sent." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong" });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { password } = req.body;
        if (!password || password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters" });
        }

        const user = await User.findOne({
            resetToken: hash(req.params.token),
            resetTokenExpire: { $gt: Date.now() }
        });
        if (!user) {
            return res.status(400).json({ message: "Link is invalid or expired" });
        }

        user.password = await bcrypt.hash(password, 10);
        user.resetToken = undefined;
        user.resetTokenExpire = undefined;
        await user.save();

        res.json({ message: "Password updated" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong" });
    }
};