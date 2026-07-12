/**
 * ============================================================================
 *  seed/seed.js
 * ============================================================================
 *  You do NOT need to manually create any database or table/collection
 *  files for MongoDB - it creates the database and every collection
 *  automatically the first time a document is saved into it.
 *
 *  This script exists purely for CONVENIENCE: it saves you from having to
 *  manually send a "register" request just to create your very first admin
 *  account, which you need in order to log in to the dashboard for the
 *  first time.
 *
 *  HOW TO RUN THIS SCRIPT (from inside the Backend folder):
 *     node seed/seed.js
 *
 *  It is safe to run more than once - it checks whether the admin already
 *  exists before creating it.
 * ============================================================================
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { AdminModel } = require("../models/Admin.model");

const SALT_ROUNDS = 10;

// The very first admin account this script will create if one doesn't
// already exist. Feel free to edit these values before running the script.
const DEFAULT_ADMIN = {
  adminID: 100,
  adminName: "Sayed Anas Sadat",
  email: "admin@hms.local",
  password: "admin123", // will be hashed below before saving - never stored as-is
  gender: "male",
  age: 22,
  mobile: 1234567890,
};

const run = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/";
  const dbName = process.env.DB_NAME || "hospital_management_system";

  try {
    // Connect to MongoDB exactly the same way index.js/config/db.js does.
    await mongoose.connect(mongoUri, { dbName });
    console.log(`Connected to MongoDB -> database: "${dbName}"`);

    // Check whether this admin already exists so re-running the script is
    // always safe and never creates duplicates.
    const existingAdmin = await AdminModel.findOne({
      adminID: DEFAULT_ADMIN.adminID,
    });

    if (existingAdmin) {
      console.log(
        `An admin with adminID ${DEFAULT_ADMIN.adminID} already exists - nothing to do.`
      );
    } else {
      const hashedPassword = await bcrypt.hash(
        DEFAULT_ADMIN.password,
        SALT_ROUNDS
      );

      await AdminModel.create({ ...DEFAULT_ADMIN, password: hashedPassword });

      console.log("Seed admin account created successfully:");
      console.log(`   adminID:  ${DEFAULT_ADMIN.adminID}`);
      console.log(`   password: ${DEFAULT_ADMIN.password}  (change this after logging in!)`);
    }
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    // Always close the connection when the script is done, otherwise the
    // Node process would hang open forever waiting on an open socket.
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();
