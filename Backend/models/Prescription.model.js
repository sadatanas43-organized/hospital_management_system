/**
 * ============================================================================
 *  models/Prescription.model.js
 *  Blueprint for a "prescription" document. Notice this schema uses NESTED
 *  objects (an object as the value of a field) to group related data
 *  together, e.g. "hospital.address.city" instead of a flat "city" field.
 * ============================================================================
 */

const mongoose = require("mongoose");

const prescriptionSchema = mongoose.Schema(
  {
    docName: {
      type: String,
      required: true,
    },

    nurseName: {
      type: String,
      required: true,
    },

    // A nested sub-object describing the hospital that issued the
    // prescription.
    hospital: {
      name: {
        type: String,
        required: true,
      },
      address: {
        street: {
          type: String,
          required: true,
        },
        city: {
          type: String,
          required: true,
        },
        state: {
          type: String,
          required: true,
        },
        pincode: {
          type: Number,
          required: true,
        },
      },
      phone: {
        type: Number,
        required: true,
        minlength: 11,
      },
    },

    // A nested sub-object describing the prescribed medicine.
    medicines: {
      diagnosis: {
        type: String,
      },
      medicineName: {
        type: String,
        required: true,
      },
      type: {
        type: String,
        required: true,
      },
      dosage: {
        quantity: {
          type: Number,
          required: true,
        },
        duration: {
          type: Number,
          required: true,
        },
      },
    },

    advice: {
      type: String,
    },

    total: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const PrescriptionModel = mongoose.model("prescription", prescriptionSchema);

// We also export the raw schema (prescriptionSchema) in case another part
// of the app ever needs to reuse this exact shape without creating a
// second Mongoose model pointed at the same collection.
module.exports = { PrescriptionModel, prescriptionSchema };
