/**
 * ============================================================================
 *  routes/report.routes.js
 *  Mounted at "/reports" in index.js.
 * ============================================================================
 */

const express = require("express");
const {
  getAllReports,
  createReport,
  updateReport,
  deleteReport,
} = require("../controllers/report.controller");

const router = express.Router();

// GET /reports -> list reports (supports query-string filtering, e.g. ?email=...)
router.get("/", getAllReports);

// POST /reports/create -> create a new medical report
router.post("/create", createReport);

// PATCH /reports/:reportId -> update one report
router.patch("/:reportId", updateReport);

// DELETE /reports/:reportId -> remove one report
router.delete("/:reportId", deleteReport);

module.exports = router;
