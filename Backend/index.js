/**
 * ============================================================================
 *  index.js  —  THE APPLICATION ENTRY POINT
 * ============================================================================
 *  This is the file Node.js actually runs when you type `npm start` or
 *  `npm run dev` (see the "scripts" section of package.json). Its job is to:
 *    1. Load configuration (environment variables).
 *    2. Create the Express application.
 *    3. Wire up global middleware (JSON parsing, CORS).
 *    4. Mount every resource's router (admin, doctors, patients, etc).
 *    5. Connect to MongoDB.
 *    6. Start listening for incoming HTTP requests.
 *
 *  Everything here is intentionally short - the real logic for each
 *  resource lives in controllers/*.controller.js, and the URL wiring lives
 *  in routes/*.routes.js. This file only ties those pieces together.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// STEP 1: Load environment variables from the ".env" file into process.env
// ---------------------------------------------------------------------------
// This MUST run before anything else that reads process.env (like config/db.js
// or any controller that reads process.env.JWT_SECRET), otherwise those
// values would be undefined.
require("dotenv").config();

// ---------------------------------------------------------------------------
// STEP 2: Import the libraries and internal modules we need
// ---------------------------------------------------------------------------
const express = require("express"); // the web framework itself
const cors = require("cors"); // lets our React frontend (running on a
// different port/domain during development) call this API without the
// browser blocking the request for security reasons.

const connectDB = require("./config/db"); // our MongoDB connection helper

// One router per resource. Each file below only defines URLs relative to
// the path it will be "mounted" at (see app.use(...) calls further down).
const adminRouter = require("./routes/admin.routes");
const ambulanceRouter = require("./routes/ambulance.routes");
const appointmentRouter = require("./routes/appointment.routes");
const bedRouter = require("./routes/bed.routes");
const doctorRouter = require("./routes/doctor.routes");
const hospitalRouter = require("./routes/hospital.routes");
const nurseRouter = require("./routes/nurse.routes");
const patientRouter = require("./routes/patient.routes");
const paymentRouter = require("./routes/payment.routes");
const prescriptionRouter = require("./routes/prescription.routes");
const reportRouter = require("./routes/report.routes");

// ---------------------------------------------------------------------------
// STEP 3: Create the Express application
// ---------------------------------------------------------------------------
// "app" is the central object we configure - every route, every piece of
// middleware, and the final app.listen() call all happen on this object.
const app = express();

// ---------------------------------------------------------------------------
// STEP 4: Global middleware
// ---------------------------------------------------------------------------
// Middleware runs on EVERY request, in the order it is registered, before
// any specific route handler.

// express.json() reads the raw request body and, if it is JSON, parses it
// into a normal JavaScript object available at req.body. Without this line,
// req.body would be undefined in every controller.
app.use(express.json());

// cors() adds the HTTP headers that tell browsers "it's OK for a webpage
// hosted somewhere else to call this API". Needed because, in local
// development, the React app (e.g. http://localhost:3000) and this API
// (e.g. http://localhost:5000) run on different ports, which browsers treat
// as different origins.
app.use(cors());

// ---------------------------------------------------------------------------
// STEP 5: A simple homepage route, mostly useful to confirm the server is up
// ---------------------------------------------------------------------------
app.get("/", (req, res) => {
  res.send("Hospital Management System API is running.");
});

// ---------------------------------------------------------------------------
// STEP 6: Mount every resource's router at its base URL
// ---------------------------------------------------------------------------
// app.use(path, router) means: "for any request whose URL starts with
// `path`, hand control over to `router`, which will look at the REST of the
// URL to decide what to do."
// Example: a request to "/doctors/login" is handled by doctorRouter, which
// internally only needs to know about the "/login" part.
app.use("/admin", adminRouter);
app.use("/ambulances", ambulanceRouter);
app.use("/appointments", appointmentRouter);
app.use("/beds", bedRouter);
app.use("/doctors", doctorRouter);
app.use("/hospitals", hospitalRouter);
app.use("/nurses", nurseRouter);
app.use("/patients", patientRouter);
app.use("/payments", paymentRouter);
app.use("/prescriptions", prescriptionRouter);
app.use("/reports", reportRouter);

// ---------------------------------------------------------------------------
// STEP 7: A catch-all 404 handler
// ---------------------------------------------------------------------------
// If a request doesn't match ANY of the routes above, Express would
// otherwise send a generic, unhelpful HTML error page. This middleware runs
// last and turns that into a clean JSON response instead.
app.use((req, res) => {
  res.status(404).send({ error: `No route found for ${req.method} ${req.originalUrl}` });
});

// ---------------------------------------------------------------------------
// STEP 8: Connect to the database, THEN start the server
// ---------------------------------------------------------------------------
// We wrap the startup in its own async function so we can clearly control
// the order of operations: connect to MongoDB first, and only start
// accepting HTTP traffic once that succeeds. This avoids a race condition
// where a request could arrive before the database connection is ready.
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB(); // see config/db.js - this will exit the process if it fails

  app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
  });
};

startServer();
