/**
 * ============================================================================
 *  controllers/nurse.controller.js
 *  Business logic for nurse accounts: list, register, login, update, delete.
 *  See controllers/admin.controller.js for a fully-annotated explanation of
 *  the register/login/password-hashing pattern used here.
 * ============================================================================
 */

const bcrypt = require("bcrypt");
const { NurseModel } = require("../models/Nurse.model");
const generateToken = require("../utils/generateToken");

const SALT_ROUNDS = 10;

/**
 * GET /nurses
 */
const getAllNurses = async (req, res) => {
  try {
    const nurses = await NurseModel.find();
    res.status(200).send(nurses);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /nurses/register
 */
const registerNurse = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingNurse = await NurseModel.findOne({ email });
    if (existingNurse) {
      return res.status(409).send({ message: "Nurse already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const newNurse = new NurseModel({ ...req.body, password: hashedPassword });
    await newNurse.save();

    const { password: _omit, ...safeNurse } = newNurse.toObject();
    return res.status(201).send({ data: safeNurse, message: "Registered" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "error" });
  }
};

/**
 * POST /nurses/login
 */
const loginNurse = async (req, res) => {
  const { nurseID, password } = req.body;

  try {
    const nurse = await NurseModel.findOne({ nurseID });

    if (!nurse) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    const passwordMatches = await bcrypt.compare(password, nurse.password);
    if (!passwordMatches) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    const token = generateToken({ id: nurse._id, role: "nurse" });
    const { password: _omit, ...safeNurse } = nurse.toObject();

    res.send({ message: "Successful", user: safeNurse, token });
  } catch (error) {
    console.log("Error logging in nurse:", error);
    res.status(500).send({ message: "Error" });
  }
};

/**
 * PATCH /nurses/:nurseId
 */
const updateNurse = async (req, res) => {
  const id = req.params.nurseId;
  const payload = req.body;

  try {
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, SALT_ROUNDS);
    }

    const nurse = await NurseModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!nurse) {
      return res.status(404).send({ message: `Nurse with id ${id} not found` });
    }

    res.status(200).send({ message: "Nurse Updated", user: nurse });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /nurses/:nurseId
 */
const deleteNurse = async (req, res) => {
  const id = req.params.nurseId;

  try {
    const nurse = await NurseModel.findByIdAndDelete(id);

    if (!nurse) {
      return res.status(404).send({ msg: `Nurse with id ${id} not found` });
    }

    res.status(200).send(`Nurse with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllNurses,
  registerNurse,
  loginNurse,
  updateNurse,
  deleteNurse,
};
