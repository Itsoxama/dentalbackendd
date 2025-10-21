const Analytics = require("../models/Analytics.model");

// Create new analytics record (protected)
const createAnalytics = async (req, res) => {
  try {
    const { callMinutes, date, time, status, duration } = req.body;

    const record = new Analytics({
      dentistId: req.user.id, // from token
      callMinutes,
      date,
      time,
      status,
      duration
    });

    await record.save();
    res.status(201).json({ message: "Analytics record created", data: record });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all analytics for logged-in dentist
const getAnalyticsByDentist = async (req, res) => {
  try {
    const { period } = req.body; // e.g. 1, 7, 30, 90
    const dentistId = req.user.id;

    let filter = { dentistId };

    if (period) {
      const now = new Date();
      const pastDate = new Date(now);
      pastDate.setDate(now.getDate() - parseInt(period));

      // Convert both to string format like 'YYYY-MM-DD'
      const nowStr = now.toISOString().split('T')[0];
      const pastStr = pastDate.toISOString().split('T')[0];

      // Filter based on your string `date` field
      filter.date = { $gte: pastStr, $lte: nowStr };
    }

    const records = await Analytics.find(filter).sort({ createdAt: -1 });

    res.status(200).json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get single record by ID (only if it belongs to the dentist)
const getAnalyticsById = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await Analytics.findOne({ _id: id, dentistId: req.user.id });

    if (!record) return res.status(404).json({ message: "Record not found" });
    res.status(200).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete analytics record (only if owned)
const deleteAnalytics = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Analytics.findOneAndDelete({ _id: id, dentistId: req.user.id });

    if (!deleted) return res.status(404).json({ message: "Record not found or unauthorized" });
    res.status(200).json({ message: "Analytics record deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createAnalytics,
  getAnalyticsByDentist,
  getAnalyticsById,
  deleteAnalytics
};
