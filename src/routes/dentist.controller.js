
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Dentist = require("../models/Dentist.model");
// Register Dentist
const registerDentist = async (req, res) => {
  try {
    const { comp, email, password } = req.body;

    const existing = await Dentist.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newDentist = new Dentist({
      companyName:comp,
      email,
      password: hashedPassword,
      status: "pending"
    });

    await newDentist.save();
    res.status(201).json({ message: "Account created successfully. Status: pending" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login Dentist
const loginDentist = async (req, res) => {
  try {
    const { email, password } = req.body;

    const dentist = await Dentist.findOne({ email,status:'active' });
    if (!dentist) {
      return res.status(404).json({ message: "Account not found" });
    }

    const isMatch = await bcrypt.compare(password, dentist.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: dentist._id, email: dentist.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      dentist: {
        companyName: dentist.companyName,
        email: dentist.email,
        status: dentist.status
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  registerDentist,
  loginDentist
};
