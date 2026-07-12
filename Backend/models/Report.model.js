/**
 * ============================================================================
 *  models/Report.model.js
 *  Blueprint for a "report" document - the medical report a doctor writes
 *  after examining a patient (diagnosis, medicines prescribed, vitals, etc).
 * ============================================================================
 */

const mongoose = require("mongoose");

const reportSchema = mongoose.Schema(
  {
    docName: {
      type: String,
      required: true,
    },

    docDepartment: {
      type: String,
      required: true,
    },

    docMobile: {
      type: Number,
      required: true,
    },

    // An ARRAY of sub-documents - a report can list any number of
    // medicines, each with its own name/dosage/duration.
    medicines: [
      {
        medName: {
          type: String,
        },
        dosage: {
          type: Number,
        },
        duration: {
          type: String,
        },
      },
    ],

    extrainfo: {
      type: String,
    },

    patientName: {
      type: String,
      required: true,
    },

    patientAge: {
      type: Number,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    patientGender: {
      type: String,
      required: true,
    },

    patientMobile: {
      type: Number,
      required: true,
    },

    patientBloodGroup: {
      type: String,
      required: true,
    },

    patientDisease: {
      type: String,
    },

    patientTemperature: {
      type: Number,
    },

    patientWeight: {
      type: Number,
    },

    patientBP: {
      type: Number,
    },

    patientGlucose: {
      type: Number,
    },

    date: {
      type: String,
    },

    time: {
      type: String,
    },
  },
  { timestamps: true }
);

const ReportModel = mongoose.model("report", reportSchema);

module.exports = { ReportModel };
