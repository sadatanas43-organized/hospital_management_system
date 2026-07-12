/**
 * ============================================================================
 *  routes/patient.routes.js
 *  Mounted at "/patients" in index.js. See routes/admin.routes.js for a
 *  full explanation of how Express routers work.
 * ============================================================================
 */

const express = require("express");
const {
  getAllPatients,
  registerPatient,
  loginPatient,
  updatePatient,
  deletePatient,
} = require("../controllers/patient.controller");

const router = express.Router();

// GET /patients -> list every patient
router.get("/", getAllPatients);

// POST /patients/register -> create/find a patient record (used by
// patients themselves, or by nurse/doctor/admin adding a new patient)
router.post("/register", registerPatient);

// POST /patients/login -> verify credentials, return a JWT + existing reports
router.post("/login", loginPatient);

// PATCH /patients/:patientId -> staff-only: update a patient's record
router.patch("/:patientId", updatePatient);

// DELETE /patients/:patientId -> staff-only: remove a patient record
router.delete("/:patientId", deletePatient);

module.exports = router;
