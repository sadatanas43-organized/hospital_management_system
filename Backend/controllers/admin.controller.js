/**
 * ============================================================================
 *  controllers/admin.controller.js
 * ============================================================================
 *  A "controller" holds the actual BUSINESS LOGIC for a resource (in this
 *  case, "admin" accounts): what happens when someone registers, logs in,
 *  updates, or deletes an admin. The routes file (routes/admin.routes.js)
 *  only decides WHICH URL + HTTP method triggers which of these functions -
 *  it stays short and readable because all the real work happens here.
 *
 *  Every function below follows the same Express pattern:
 *    (req, res) => { ... }
 *  - "req" (request)  = everything the client sent us (URL params, body, etc)
 *  - "res" (response) = the object we use to send something back
 * ============================================================================
 */

const bcrypt = require("bcrypt");
const { AdminModel } = require("../models/Admin.model");
const { NurseModel } = require("../models/Nurse.model");
const { DoctorModel } = require("../models/Doctor.model");
const { PatientModel } = require("../models/Patient.model");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

// How many "salt rounds" bcrypt should use when hashing passwords. Higher
// = more secure but slower. 10 is the commonly recommended default.
const SALT_ROUNDS = 10;

/**
 * GET /admin
 * List every admin account in the database.
 */
const getAllAdmins = async (req, res) => {
  try {
    // .find() with no filter returns EVERY document in the "admins"
    // collection.
    const admins = await AdminModel.find();
    res.status(200).send(admins);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong." });
  }
};

/**
 * POST /admin/register
 * Create a brand new admin account.
 */
const registerAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Step 1: make sure nobody has already registered with this email.
    const existingAdmin = await AdminModel.findOne({ email });
    if (existingAdmin) {
      return res.status(409).send({ message: "Admin already exists." });
    }

    // Step 2: NEVER save a plain-text password. bcrypt.hash() scrambles it
    // into something irreversible; even if the database were leaked, the
    // real password could not be recovered from the hash.
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Step 3: build a new document using the model, swapping in the
    // hashed password, then save it to MongoDB.
    const newAdmin = new AdminModel({ ...req.body, password: hashedPassword });
    await newAdmin.save();

    // Step 4: send back the created record (never send the password back,
    // even hashed - it isn't needed by the frontend).
    const { password: _omit, ...safeAdmin } = newAdmin.toObject();
    return res.status(201).send({ data: safeAdmin, message: "Registered" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "error" });
  }
};

/**
 * POST /admin/login
 * Verify credentials and, if correct, hand back a JWT the frontend can use
 * to prove "I am logged in" on future requests.
 */
const loginAdmin = async (req, res) => {
  const { adminID, password } = req.body;

  try {
    // Look the admin up by their numeric ID only (NOT by password - we
    // never search by password since it is hashed and would never match).
    const admin = await AdminModel.findOne({ adminID });

    if (!admin) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    // bcrypt.compare() re-hashes the submitted password using the same
    // salt stored inside admin.password, then checks if the two hashes
    // match. This is the correct way to check a password against a hash.
    const passwordMatches = await bcrypt.compare(password, admin.password);

    if (!passwordMatches) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    // Credentials are correct - issue a signed token containing just
    // enough information to identify this user later (never the password).
    const token = generateToken({ id: admin._id, role: "admin" });

    const { password: _omit, ...safeAdmin } = admin.toObject();
    res.send({ message: "Successful", user: safeAdmin, token });
  } catch (error) {
    console.log("Error logging in admin:", error);
    res.status(500).send({ message: "Error" });
  }
};

/**
 * PATCH /admin/:adminId
 * Update one existing admin's fields.
 */
const updateAdmin = async (req, res) => {
  const id = req.params.adminId;
  const payload = req.body;

  try {
    // If the request tries to change the password, we must hash the new
    // one too - otherwise it would be saved in plain text.
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, SALT_ROUNDS);
    }

    const admin = await AdminModel.findByIdAndUpdate(id, payload, {
      new: true, // return the UPDATED document instead of the old one
    });

    if (!admin) {
      return res.status(404).send({ msg: `Admin with id ${id} not found` });
    }

    res.status(200).send(`Admin with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /admin/:adminId
 * Permanently remove an admin account.
 */
const deleteAdmin = async (req, res) => {
  const id = req.params.adminId;

  try {
    const admin = await AdminModel.findByIdAndDelete(id);

    if (!admin) {
      return res.status(404).send({ msg: `Admin with id ${id} not found` });
    }

    res.status(200).send(`Admin with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

/**
 * POST /admin/password
 * Emails a user's ID + password to them directly (used by an admin who
 * already knows the details and wants to resend them).
 *
 * NOTE: because passwords are now hashed, we can only email a password we
 * already have in PLAIN TEXT at the moment it's submitted here - we can
 * never recover an already-hashed password from the database. This route
 * simply forwards whatever plain-text password the caller supplies.
 */
const emailPassword = async (req, res) => {
  const { email, userId, password } = req.body;

  try {
    await sendEmail({
      to: email,
      subject: "Account ID and Password",
      text: `This is your User Id: ${userId} and Password: ${password}.`,
    });
    res.send("Password reset email sent");
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Unable to send email." });
  }
};

/**
 * POST /admin/forgot
 * "Forgot password" flow. Because we now store HASHED passwords, we can no
 * longer email someone their actual password (that's actually a good
 * security improvement!). Instead we email them a freshly generated
 * temporary password and update their account to use it, so they can log
 * in and change it afterwards.
 */
const forgotPassword = async (req, res) => {
  const { email, type } = req.body;

  // Map the "type" sent by the frontend to the right Mongoose model and
  // the right field name used for that role's login ID.
  const modelsByType = {
    nurse: { Model: NurseModel, idField: "nurseID" },
    patient: { Model: PatientModel, idField: "patientID" },
    admin: { Model: AdminModel, idField: "adminID" },
    doctor: { Model: DoctorModel, idField: "docID" },
  };

  const entry = modelsByType[type];
  if (!entry) {
    return res.status(400).send({ message: "Unknown account type." });
  }

  try {
    const user = await entry.Model.findOne({ email });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }

    // Generate a short random temporary password, e.g. "a1b2c3d4".
    const temporaryPassword = Math.random().toString(36).slice(-8);
    const hashedTemporaryPassword = await bcrypt.hash(
      temporaryPassword,
      SALT_ROUNDS
    );

    user.password = hashedTemporaryPassword;
    await user.save();

    await sendEmail({
      to: email,
      subject: "Account ID and Password",
      text: `This is your User Id: ${user[entry.idField]} and your new temporary Password: ${temporaryPassword}.`,
    });

    res.send("Password reset email sent");
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Unable to process request." });
  }
};

// We export every handler function so routes/admin.routes.js can wire each
// one up to a specific URL + HTTP method.
module.exports = {
  getAllAdmins,
  registerAdmin,
  loginAdmin,
  updateAdmin,
  deleteAdmin,
  emailPassword,
  forgotPassword,
};
