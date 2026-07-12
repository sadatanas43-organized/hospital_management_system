/**
 * ============================================================================
 *  routes/payment.routes.js
 *  Mounted at "/payments" in index.js.
 * ============================================================================
 */

const express = require("express");
const {
  getAllPayments,
  addPayment,
  updatePayment,
  deletePayment,
} = require("../controllers/payment.controller");

const router = express.Router();

// GET /payments -> list every payment (with its report populated)
router.get("/", getAllPayments);

// POST /payments/add -> record a new payment
router.post("/add", addPayment);

// PATCH /payments/:paymentId -> update one payment (e.g. mark as paid)
router.patch("/:paymentId", updatePayment);

// DELETE /payments/:paymentId -> remove one payment record
router.delete("/:paymentId", deletePayment);

module.exports = router;
