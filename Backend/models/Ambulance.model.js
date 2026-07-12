/**
 * ============================================================================
 *  models/Ambulance.model.js
 *  Blueprint for an "ambulance" document stored in MongoDB.
 * ============================================================================
 */

const mongoose = require("mongoose");

const ambulanceSchema = mongoose.Schema(
  {
    // e.g. "Basic", "ICU", "Cardiac" - the category of ambulance.
    type: {
      type: String,
      required: true,
    },

    // Cost of booking this ambulance.
    charges: {
      type: Number,
      required: true,
    },

    ambulanceID: {
      type: Number,
      required: true,
    },

    ambulanceDriver: {
      type: String,
      required: true,
    },

    // Driver's/vehicle's contact number.
    number: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const AmbulanceModel = mongoose.model("ambulance", ambulanceSchema);

module.exports = { AmbulanceModel };
