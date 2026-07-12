/**
 * ============================================================================
 *  routes/prescription.routes.js
 *  Mounted at "/prescriptions" in index.js.
 * ============================================================================
 */

const express = require("express");
const {
  getAllPrescriptions,
  createPrescription,
  updatePrescription,
  deletePrescription,
} = require("../controllers/prescription.controller");

const router = express.Router();

// GET /prescriptions -> list prescriptions (supports query-string filtering)
router.get("/", getAllPrescriptions);

// POST /prescriptions/create -> create a new prescription
router.post("/create", createPrescription);

// PATCH /prescriptions/:prescriptionId -> update one prescription
router.patch("/:prescriptionId", updatePrescription);

// DELETE /prescriptions/:prescriptionId -> remove one prescription
router.delete("/:prescriptionId", deletePrescription);

module.exports = router;
