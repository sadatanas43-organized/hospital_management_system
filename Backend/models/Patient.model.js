/**
 * ============================================================================
 *  models/Patient.model.js
 *  Blueprint for a "patient" document stored in MongoDB.
 *  See models/Admin.model.js for a fully-annotated explanation of how
 *  Mongoose schemas/models work - the same rules apply here.
 * ============================================================================
 */

const mongoose = require("mongoose");

const patientSchema = mongoose.Schema(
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
      minlength: 10,
    },

    email: {
      type: String,
    },

    // Stored as a bcrypt HASH. Defaults to the hash of the word "password"
    // only for quick-add patients created by a nurse/doctor without setting
    // one explicitly - they should change it on first real login.
    password: {
      type: String,
      default: "password",
    },

    age: {
      type: Number,
    },

    department: {
      type: String,
    },

    gender: {
      type: String,
    },

    bloodGroup: {
      type: String,
    },

    DOB: {
      type: String,
    },

    address: {
      type: String,
    },

    image: {
      type: String,
    },

    disease: {
      type: String,
    },

    details: {
      type: String,
    },

    // Whether the patient is currently admitted in the hospital.
    admitted: {
      type: Boolean,
      default: true,
    },

    date: {
      type: Date,
    },

    // These two fields store a REFERENCE (a MongoDB ObjectId) that points
    // at a document in another collection, instead of copying that data in
    // directly. This is how relationships work in MongoDB/Mongoose.
    // `ref: "doctor"` tells Mongoose which model to look in when we ask it
    // to "populate" (fill in) this field with the real doctor document.
    docID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "doctor",
    },

    nurseID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "nurse",
    },
  },
  { timestamps: true }
);

const PatientModel = mongoose.model("patient", patientSchema);

module.exports = { PatientModel };
