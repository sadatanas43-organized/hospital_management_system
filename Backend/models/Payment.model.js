/**
 * ============================================================================
 *  models/Payment.model.js
 *  Blueprint for a "payment" document - tracks whether a particular medical
 *  report/bill has been paid for.
 * ============================================================================
 */

const mongoose = require("mongoose");

const paymentSchema = mongoose.Schema(
  {
    // A REFERENCE to the report this payment belongs to.
    reportID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "report",
      required: true,
    },

    paid: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const PaymentModel = mongoose.model("payment", paymentSchema);

module.exports = { PaymentModel };
