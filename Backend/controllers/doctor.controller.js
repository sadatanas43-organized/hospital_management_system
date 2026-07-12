/**
 * ============================================================================
 *  controllers/doctor.controller.js
 *  Business logic for doctor accounts: list, register, login, update,
 *  delete. See controllers/admin.controller.js for a fully-annotated
 *  explanation of the register/login/password-hashing pattern used here.
 * ============================================================================
 */

const bcrypt = require("bcrypt");
const { DoctorModel } = require("../models/Doctor.model");
const generateToken = require("../utils/generateToken");

const SALT_ROUNDS = 10;

/**
 * GET /doctors
 * List every doctor.
 */
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await DoctorModel.find();
    res.status(200).send(doctors);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /doctors/register
 * Create a new doctor account. Password is hashed before saving.
 */
const registerDoctor = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingDoctor = await DoctorModel.findOne({ email });
    if (existingDoctor) {
      return res.status(409).send({ message: "Doctor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const newDoctor = new DoctorModel({ ...req.body, password: hashedPassword });
    await newDoctor.save();

    const { password: _omit, ...safeDoctor } = newDoctor.toObject();
    return res.status(201).send({ data: safeDoctor, message: "Registered" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "error" });
  }
};

/**
 * POST /doctors/login
 * Verify docID + password, return a JWT on success.
 */
const loginDoctor = async (req, res) => {
  const { docID, password } = req.body;

  try {
    const doctor = await DoctorModel.findOne({ docID });

    if (!doctor) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    const passwordMatches = await bcrypt.compare(password, doctor.password);
    if (!passwordMatches) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    const token = generateToken({ id: doctor._id, role: "doctor" });
    const { password: _omit, ...safeDoctor } = doctor.toObject();

    res.send({ message: "Successful", user: safeDoctor, token });
  } catch (error) {
    console.log("Error logging in doctor:", error);
    res.status(500).send({ message: "Error" });
  }
};

/**
 * PATCH /doctors/:doctorId
 * Update a doctor's profile.
 */
const updateDoctor = async (req, res) => {
  const id = req.params.doctorId;
  const payload = req.body;

  try {
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, SALT_ROUNDS);
    }

    const doctor = await DoctorModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!doctor) {
      return res.status(404).send({ message: `Doctor with id ${id} not found` });
    }

    res.status(200).send({ message: "Doctor Updated", user: doctor });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /doctors/:doctorId
 */
const deleteDoctor = async (req, res) => {
  const id = req.params.doctorId;

  try {
    const doctor = await DoctorModel.findByIdAndDelete(id);

    if (!doctor) {
      return res.status(404).send({ msg: `Doctor with id ${id} not found` });
    }

    res.status(200).send(`Doctor with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllDoctors,
  registerDoctor,
  loginDoctor,
  updateDoctor,
  deleteDoctor,
};
