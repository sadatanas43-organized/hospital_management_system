/**
 * ============================================================================
 *  routes/ambulance.routes.js
 *  Mounted at "/ambulances" in index.js.
 * ============================================================================
 */

const express = require("express");
const {
  getAllAmbulances,
  addAmbulance,
  updateAmbulance,
  deleteAmbulance,
} = require("../controllers/ambulance.controller");

const router = express.Router();

// GET /ambulances -> list ambulances (supports ?type=... filtering)
router.get("/", getAllAmbulances);

// POST /ambulances/add -> register a new ambulance
router.post("/add", addAmbulance);

// PATCH /ambulances/:ambulanceId -> update one ambulance
router.patch("/:ambulanceId", updateAmbulance);

// DELETE /ambulances/:ambulanceId -> remove one ambulance
router.delete("/:ambulanceId", deleteAmbulance);

module.exports = router;
