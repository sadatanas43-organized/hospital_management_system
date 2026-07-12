/**
 * ============================================================================
 *  routes/admin.routes.js
 * ============================================================================
 *  A "router" is a mini Express app dedicated to one resource - here,
 *  everything related to "admin" accounts. index.js mounts this router at
 *  the "/admin" path (see app.use("/admin", adminRouter) in index.js), so
 *  every path written below is actually relative to "/admin".
 *  Example: router.get("/") really means "GET /admin".
 *
 *  This file intentionally contains almost NO logic - it just maps
 *  "HTTP method + URL" combinations to the matching function imported from
 *  controllers/admin.controller.js. Keeping routing and logic separate
 *  makes both pieces much easier to read.
 * ============================================================================
 */

const express = require("express");
const {
  getAllAdmins,
  registerAdmin,
  loginAdmin,
  updateAdmin,
  deleteAdmin,
  emailPassword,
  forgotPassword,
} = require("../controllers/admin.controller");

// express.Router() creates a new, isolated router instance.
const router = express.Router();

// GET /admin -> list every admin
router.get("/", getAllAdmins);

// POST /admin/register -> create a new admin account
router.post("/register", registerAdmin);

// POST /admin/login -> verify credentials, return a JWT
router.post("/login", loginAdmin);

// PATCH /admin/:adminId -> update one admin (":adminId" is a URL parameter,
// accessible in the controller as req.params.adminId)
router.patch("/:adminId", updateAdmin);

// DELETE /admin/:adminId -> remove one admin
router.delete("/:adminId", deleteAdmin);

// POST /admin/password -> email an ID + password directly to a user
router.post("/password", emailPassword);

// POST /admin/forgot -> "forgot password" flow, emails a fresh temporary
// password to the account's email address
router.post("/forgot", forgotPassword);

// This router gets required and mounted inside index.js.
module.exports = router;
