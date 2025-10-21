const express = require("express");
const {
  createAnalytics,
  getAnalyticsByDentist,
  getAnalyticsById,
  deleteAnalytics
} = require("./analytics.controller");
const authMiddleware = require("../utils/auth");

const router = express.Router();

router.post("/api/analytics", authMiddleware, createAnalytics);
router.post("/api/getanalytics", authMiddleware, getAnalyticsByDentist);

module.exports = router;
