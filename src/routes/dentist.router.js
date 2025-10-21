const express = require("express");
const { registerDentist, loginDentist } = require("./dentist.controller.js");
const { protect } = require("../utils/auth.js");

const router = express.Router();

router.post("/api/auth/signup", registerDentist);
router.post("/api/auth/login", loginDentist)



module.exports = router;
