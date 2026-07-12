/**
 * ============================================================================
 *  routes/hospital.routes.js
 *  Mounted at "/hospitals" in index.js.
 * ============================================================================
 */

const express = require("express");
const { getHospitalStats } = require("../controllers/hospital.controller");

const router = express.Router();

// GET /hospitals -> summary counters used by the admin dashboard
router.get("/", getHospitalStats);

module.exports = router;
