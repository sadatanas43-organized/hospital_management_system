/**
 * ============================================================================
 *  models/Hospital.model.js
 *  This model is a little different from the others: instead of storing a
 *  real-world entity, it stores a SNAPSHOT of overall hospital statistics
 *  (used by the admin dashboard's summary counters).
 *  In this project the numbers are actually computed on the fly in
 *  controllers/hospital.controller.js, but the schema is kept in case the
 *  team wants to persist historical snapshots later.
 * ============================================================================
 */

const mongoose = require("mongoose");

const hospitalSchema = mongoose.Schema(
  {
    docNumbers: {
      type: Number,
    },

    patientNumbers: {
      type: Number,
    },

    nurseNumbers: {
      type: Number,
    },

    ambulanceNumbers: {
      type: Number,
    },

    roomsNumbers: {
      type: Number,
    },

    bedNumbers: {
      type: Number,
    },

    appointmentNumbers: {
      type: Number,
    },

    reportsNumbers: {
      type: Number,
    },
  },
  { timestamps: true }
);

const HospitalModel = mongoose.model("hospital", hospitalSchema);

module.exports = { HospitalModel };
