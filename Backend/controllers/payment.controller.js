/**
 * ============================================================================
 *  controllers/payment.controller.js
 *  CRUD logic for payments (tracking whether a report/bill has been paid).
 * ============================================================================
 */

const { PaymentModel } = require("../models/Payment.model");

/**
 * GET /payments
 * Returns every payment with its related report "populated" in place of
 * just the raw reportID.
 */
const getAllPayments = async (req, res) => {
  try {
    const payments = await PaymentModel.find().populate({ path: "reportID" });
    res.status(200).send(payments);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /payments/add
 */
const addPayment = async (req, res) => {
  try {
    const payment = new PaymentModel(req.body);
    await payment.save();
    res.status(201).send({ message: "Payment created successfully" });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Error occurred, unable to receive the payment." });
  }
};

/**
 * PATCH /payments/:paymentId
 */
const updatePayment = async (req, res) => {
  const id = req.params.paymentId;
  const payload = req.body;

  try {
    const payment = await PaymentModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!payment) {
      return res.status(404).send({ msg: `Payment with id ${id} not found` });
    }

    res.status(200).send(`Payment with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /payments/:paymentId
 */
const deletePayment = async (req, res) => {
  const id = req.params.paymentId;

  try {
    const payment = await PaymentModel.findByIdAndDelete(id);

    if (!payment) {
      return res.status(404).send({ msg: `Payment with id ${id} not found` });
    }

    res.status(200).send(`Payment with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = { getAllPayments, addPayment, updatePayment, deletePayment };
