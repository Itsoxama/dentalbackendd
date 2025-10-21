const mongoose = require("mongoose");

const dentistSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "active", "inactive"],
    default: "pending",
  },
}, { timestamps: true });

module.exports = mongoose.model("Dentist", dentistSchema);
