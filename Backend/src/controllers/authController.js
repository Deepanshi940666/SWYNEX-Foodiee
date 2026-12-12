const bcrypt = require("bcryptjs");
const User = require("../models/user");

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //name khali ya email khali ya password khali
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // password.length < 8 ho to 400 error
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password should be of 8 or more than 8 characters" });
    }

    // existingUser = await User.findOne({ email }) mil gaya to res.status(409).json({ message: "Email already registered" })
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    //yah hum password ko bcrypt form m store karenge
    // Input:   "12345678"
    // Output:  "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
    const hashedPassword = await bcrypt.hash(password, 10);

    // await User.create({ name, email, password: hashedPassword })
    await User.create({
      name: name,
      email: email,
      password: hashedPassword,
    });

    //Dhyan: response mein password kabhi mat bhejna
    res.status(201).json({ message: "Account created successfully" });
  } catch (error) {
    console.log("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { signup };
