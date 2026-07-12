/**
 * ============================================================================
 *  routes/appointment.routes.js
 *  Mounted at "/appointments" in index.js.
 * ============================================================================
 */

const express = require("express");
const {
  getAllAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/appointment.controller");

const router = express.Router();

// GET /appointments -> list appointments (supports query-string filtering)
router.get("/", getAllAppointments);

// POST /appointments/create -> book a new appointment
router.post("/create", createAppointment);

// PATCH /appointments/:appointmentId -> update one appointment
router.patch("/:appointmentId", updateAppointment);

// DELETE /appointments/:appointmentId -> cancel/remove one appointment
router.delete("/:appointmentId", deleteAppointment);

module.exports = router;
