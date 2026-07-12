/**
 * ============================================================================
 *  routes/bed.routes.js
 *  Mounted at "/beds" in index.js.
 * ============================================================================
 */

const express = require("express");
const {
  getAllBeds,
  getSingleBed,
  addBed,
  updateBed,
  dischargeBed,
  deleteBed,
} = require("../controllers/bed.controller");

const router = express.Router();

// GET /beds -> list every bed, with patient/doctor/nurse info populated
router.get("/", getAllBeds);

// POST /beds/single -> look up ONE bed by bedNumber + roomNumber
router.post("/single", getSingleBed);

// POST /beds/add -> create a new bed
router.post("/add", addBed);

// PATCH /beds/:bedId -> update one bed
router.patch("/:bedId", updateBed);

// PUT /beds/discharge -> free up a bed by discharging its patient
router.put("/discharge", dischargeBed);

// DELETE /beds/:bedId -> remove one bed
router.delete("/:bedId", deleteBed);

module.exports = router;
