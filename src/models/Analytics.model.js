const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema({
  dentistId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Dentist",
    required: true
  },
  callMinutes: {
    type: Number,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  status: {
    type: String,
  },
  duration: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Analytics", analyticsSchema);
