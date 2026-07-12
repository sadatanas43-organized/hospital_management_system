/**
 * ============================================================================
 *  routes/doctor.routes.js
 *  Mounted at "/doctors" in index.js. See routes/admin.routes.js for a full
 *  explanation of how Express routers work.
 * ============================================================================
 */

const express = require("express");
const {
  getAllDoctors,
  registerDoctor,
  loginDoctor,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctor.controller");

const router = express.Router();

// GET /doctors -> list every doctor
router.get("/", getAllDoctors);

// POST /doctors/register -> create a new doctor account
router.post("/register", registerDoctor);

// POST /doctors/login -> verify credentials, return a JWT
router.post("/login", loginDoctor);

// PATCH /doctors/:doctorId -> update one doctor's profile
router.patch("/:doctorId", updateDoctor);

// DELETE /doctors/:doctorId -> remove one doctor
router.delete("/:doctorId", deleteDoctor);

module.exports = router;
