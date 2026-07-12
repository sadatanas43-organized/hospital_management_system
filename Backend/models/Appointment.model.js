/**
 * ============================================================================
 *  models/Appointment.model.js
 *  Blueprint for an "appointment" document - a patient's request to be seen
 *  by a doctor on a given date/time.
 * ============================================================================
 */

const mongoose = require("mongoose");

const appointmentSchema = mongoose.Schema(
  {
    userType: {
      type: String,
      default: "patient",
    },

    patientID: {
      type: Number,
      required: true,
    },

    patientName: {
      type: String,
    },

    mobile: {
      type: Number,
    },

    email: {
      type: String,
    },

    address: {
      type: String,
    },

    disease: {
      type: String,
    },

    // Which hospital department the appointment is for.
    department: {
      type: String,
    },

    time: {
      type: String,
    },

    date: {
      type: String,
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const AppointmentModel = mongoose.model("appointment", appointmentSchema);

module.exports = { AppointmentModel };
