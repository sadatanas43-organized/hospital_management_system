/**
 * ============================================================================
 *  models/Bed.model.js
 *  Blueprint for a "bed" document - represents one physical bed inside one
 *  physical room in the hospital.
 * ============================================================================
 */

const mongoose = require("mongoose");

const bedSchema = mongoose.Schema(
  {
    bedNumber: {
      type: Number,
      required: true,
    },

    roomNumber: {
      type: Number,
      required: true,
    },

    // Free-text status, e.g. "available" / "occupied".
    occupied: {
      type: String,
    },

    // A REFERENCE to the patient document currently assigned to this bed.
    // Empty/undefined when the bed is free. See Patient.model.js for more
    // on how references + population work.
    patientID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "patient",
    },
  },
  { timestamps: true }
);

const BedModel = mongoose.model("bed", bedSchema);

module.exports = { BedModel };
