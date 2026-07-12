/**
 * ============================================================================
 *  controllers/patient.controller.js
 *  Business logic for patient records. Patients can be registered by a
 *  nurse/doctor/admin (not necessarily by themselves), can log in to view
 *  their own reports, and can be updated/removed by staff.
 * ============================================================================
 */

const bcrypt = require("bcrypt");
const { PatientModel } = require("../models/Patient.model");
const { ReportModel } = require("../models/Report.model");
const generateToken = require("../utils/generateToken");

const SALT_ROUNDS = 10;

/**
 * GET /patients
 */
const getAllPatients = async (req, res) => {
  try {
    const patients = await PatientModel.find();
    res.status(200).send({ patients });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /patients/register
 * Used whenever a patient record is created - by the patient themself, or
 * by a nurse/doctor/admin adding them on arrival.
 */
const registerPatient = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingPatient = await PatientModel.findOne({ email });
    if (existingPatient) {
      return res.send({
        message: "Patient already exists",
        id: existingPatient.patientID,
      });
    }

    // A patient may be registered without ever choosing a password
    // themselves (e.g. added directly by a nurse). In that case the model
    // default ("password") is used, so we still hash SOMETHING consistent.
    const plainPassword = password || "password";
    const hashedPassword = await bcrypt.hash(plainPassword, SALT_ROUNDS);

    const newPatient = new PatientModel({
      ...req.body,
      password: hashedPassword,
    });
    await newPatient.save();

    res.status(201).send({ id: newPatient.patientID });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong, unable to register." });
  }
};

/**
 * POST /patients/login
 * On success, also returns the patient's existing medical report(s) so the
 * frontend doesn't need a second request right after logging in.
 */
const loginPatient = async (req, res) => {
  const { patientID, password } = req.body;

  try {
    const patient = await PatientModel.findOne({ patientID });

    if (!patient) {
      return res
        .status(401)
        .send({ message: "Wrong credentials, Please try again." });
    }

    const passwordMatches = await bcrypt.compare(password, patient.password);
    if (!passwordMatches) {
      return res
        .status(401)
        .send({ message: "Wrong credentials, Please try again." });
    }

    const token = generateToken({ id: patient._id, role: "patient" });
    const report = await ReportModel.find({ email: patient.email });
    const { password: _omit, ...safePatient } = patient.toObject();

    res.send({
      message: "Login Successful.",
      user: safePatient,
      token,
      report,
    });
  } catch (error) {
    console.log("Error occurred, unable to Login.", error);
    res.status(500).send({ message: "Error occurred, unable to Login." });
  }
};

/**
 * PATCH /patients/:patientId
 * Only staff (admin/doctor/nurse) should call this in the real app - the
 * frontend is responsible for only showing this option to those roles.
 */
const updatePatient = async (req, res) => {
  const id = req.params.patientId;
  const payload = req.body;

  try {
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, SALT_ROUNDS);
    }

    const patient = await PatientModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!patient) {
      return res.status(404).send({ msg: `Patient with id ${id} not found` });
    }

    res.status(200).send(`Patient with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /patients/:patientId
 */
const deletePatient = async (req, res) => {
  const id = req.params.patientId;

  try {
    const patient = await PatientModel.findByIdAndDelete(id);

    if (!patient) {
      return res.status(404).send({ msg: `Patient with id ${id} not found` });
    }

    res.status(200).send(`Patient with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllPatients,
  registerPatient,
  loginPatient,
  updatePatient,
  deletePatient,
};
