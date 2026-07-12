/**
 * ============================================================================
 *  models/Doctor.model.js
 *  Blueprint for a "doctor" document stored in MongoDB.
 *  See models/Admin.model.js for a fully-annotated explanation of how
 *  Mongoose schemas/models work - the same rules apply here.
 * ============================================================================
 */

const mongoose = require("mongoose");

const doctorSchema = mongoose.Schema(
  {
    userType: {
      type: String,
      default: "doctor",
    },

    // Short numeric ID doctors use to log in (not the MongoDB _id).
    docID: {
      type: Number,
      required: true,
    },

    docName: {
      type: String,
    },

    mobile: {
      type: Number,
    },

    email: {
      type: String,
    },

    // Stored as a bcrypt HASH, never as plain text. Hashing happens in
    // controllers/doctor.controller.js before saving.
    password: {
      type: String,
      required: true,
    },

    age: {
      type: Number,
    },

    gender: {
      type: String,
    },

    bloodGroup: {
      type: String,
    },

    DOB: {
      type: Date,
    },

    address: {
      type: String,
    },

    education: {
      type: String,
    },

    // Which hospital department the doctor belongs to (e.g. "Cardiology").
    department: {
      type: String,
    },

    image: {
      type: String,
      default:
        "https://res.cloudinary.com/diverse/image/upload/v1674562453/diverse/oipm1ecb1yudf9eln7az.jpg",
    },

    details: {
      type: String,
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

const DoctorModel = mongoose.model("doctor", doctorSchema);

module.exports = { DoctorModel };
