/**
 * ============================================================================
 *  models/Nurse.model.js
 *  Blueprint for a "nurse" document stored in MongoDB.
 *  See models/Admin.model.js for a fully-annotated explanation of how
 *  Mongoose schemas/models work - the same rules apply here.
 * ============================================================================
 */

const mongoose = require("mongoose");

const nurseSchema = mongoose.Schema(
  {
    userType: {
      type: String,
      default: "nurse",
    },

    nurseID: {
      type: Number,
      required: true,
    },

    nurseName: {
      type: String,
    },

    mobile: {
      type: Number,
      minlength: 10,
    },

    email: {
      type: String,
    },

    // Stored as a bcrypt HASH, never plain text.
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
      type: String,
    },

    address: {
      type: String,
    },

    education: {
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
  { timestamps: true }
);

const NurseModel = mongoose.model("nurse", nurseSchema);

module.exports = { NurseModel };
