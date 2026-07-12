/**
 * ============================================================================
 *  controllers/prescription.controller.js
 *  CRUD logic for prescriptions.
 * ============================================================================
 */

const { PrescriptionModel } = require("../models/Prescription.model");

/**
 * GET /prescriptions
 * Supports optional query-string filtering.
 */
const getAllPrescriptions = async (req, res) => {
  const query = req.query;

  try {
    const prescriptions = await PrescriptionModel.find(query);
    res.status(200).send(prescriptions);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /prescriptions/create
 */
const createPrescription = async (req, res) => {
  try {
    const prescription = new PrescriptionModel(req.body);
    await prescription.save();
    res.status(201).send("Prescription successfully created.");
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Error occurred, unable to create a prescription." });
  }
};

/**
 * PATCH /prescriptions/:prescriptionId
 */
const updatePrescription = async (req, res) => {
  const id = req.params.prescriptionId;
  const payload = req.body;

  try {
    const prescription = await PrescriptionModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!prescription) {
      return res
        .status(404)
        .send({ msg: `Prescription with id ${id} not found` });
    }

    res.status(200).send(`Prescription with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /prescriptions/:prescriptionId
 */
const deletePrescription = async (req, res) => {
  const id = req.params.prescriptionId;

  try {
    const prescription = await PrescriptionModel.findByIdAndDelete(id);

    if (!prescription) {
      return res
        .status(404)
        .send({ msg: `Prescription with id ${id} not found` });
    }

    res.status(200).send(`Prescription with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllPrescriptions,
  createPrescription,
  updatePrescription,
  deletePrescription,
};
