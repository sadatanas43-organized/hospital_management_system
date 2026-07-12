/**
 * ============================================================================
 *  routes/nurse.routes.js
 *  Mounted at "/nurses" in index.js. See routes/admin.routes.js for a full
 *  explanation of how Express routers work.
 * ============================================================================
 */

const express = require("express");
const {
  getAllNurses,
  registerNurse,
  loginNurse,
  updateNurse,
  deleteNurse,
} = require("../controllers/nurse.controller");

const router = express.Router();

// GET /nurses -> list every nurse
router.get("/", getAllNurses);

// POST /nurses/register -> create a new nurse account
router.post("/register", registerNurse);

// POST /nurses/login -> verify credentials, return a JWT
router.post("/login", loginNurse);

// PATCH /nurses/:nurseId -> update one nurse's profile
router.patch("/:nurseId", updateNurse);

// DELETE /nurses/:nurseId -> remove one nurse
router.delete("/:nurseId", deleteNurse);

module.exports = router;
