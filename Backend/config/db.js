/**
 * ============================================================================
 *  config/db.js
 * ============================================================================
 *  PURPOSE OF THIS FILE:
 *  This file's only job is to connect our Express server to our MongoDB
 *  database. We keep this logic in its own file (instead of writing it
 *  directly inside index.js) so that:
 *    1. index.js stays short and easy to read.
 *    2. If we ever need to change HOW we connect to the database, we only
 *       have to change it in ONE place.
 * ============================================================================
 */

// "mongoose" is a library (an ODM - Object Data Modeling tool) that lets us
// talk to MongoDB using plain JavaScript objects and functions instead of
// writing raw MongoDB queries. We installed it with `npm install mongoose`.
const mongoose = require("mongoose");

/**
 * connectDB()
 * -----------------------------------------------------------------------
 * An async function that opens a connection to MongoDB.
 *
 * We read the connection string from process.env.MONGO_URI, which means
 * the real value lives inside the ".env" file (never hard-coded here).
 * This keeps sensitive/environment-specific values out of the source code.
 *
 * Example values you can put in your .env file:
 *   MONGO_URI=mongodb://localhost:27017/
 *   DB_NAME=hospital_management_system
 *
 * NOTE ON THE CONNECTION STRING:
 * "mongodb://localhost:27017/" by itself points at your LOCAL MongoDB
 * server but does not name a specific database. That is completely valid -
 * MongoDB will simply create a database with the name we give it below
 * (via the `dbName` option) the very first time we save something to it.
 * You do NOT need to manually create the database or any files for it;
 * MongoDB creates databases and collections automatically the first time
 * data is written.
 */
const connectDB = async () => {
  // process.env.MONGO_URI comes from the .env file. If someone forgets to
  // create a .env file, we fall back to the local default so the app can
  // still boot on a freshly cloned machine that has MongoDB running.
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/";

  // The name of the database inside that MongoDB server. Kept separate so
  // the exact connection string requested by the team
  // ("mongodb://localhost:27017/") can be used as-is in .env, while we
  // still get a clearly named database instead of MongoDB's "test" default.
  const dbName = process.env.DB_NAME || "hospital_management_system";

  try {
    // mongoose.connect() returns a Promise, so we "await" it. Execution
    // pauses on this line until MongoDB confirms the connection succeeded
    // (or throws an error, which we catch below).
    await mongoose.connect(mongoUri, { dbName });

    console.log(`MongoDB connected successfully -> database: "${dbName}"`);
  } catch (error) {
    // If the connection fails (e.g. MongoDB isn't running on your machine,
    // or the connection string is wrong), we log the error clearly and
    // stop the whole process. There is no point running an API server
    // that cannot talk to its database.
    console.error("MongoDB connection FAILED.");
    console.error(error.message);
    process.exit(1); // 1 = exit code meaning "something went wrong"
  }
};

// We export the function (not the connection itself) so index.js can decide
// WHEN to call it - this makes startup order easy to follow.
module.exports = connectDB;
