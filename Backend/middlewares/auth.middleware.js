/**
 * ============================================================================
 *  middlewares/auth.middleware.js
 * ============================================================================
 *  A "middleware" in Express is just a function that runs BEFORE your final
 *  route handler. It receives the same (req, res, next) that a normal route
 *  gets, and it must call next() to let the request continue - if it
 *  doesn't call next(), the request stops right there.
 *
 *  This file replaces the FOUR nearly-identical files the project used to
 *  have (adminAuth.js, doctorAuth.js, nurseAuth.js, patientAuth.js). They
 *  all did the exact same thing (verify a JWT) with only the field name
 *  changing, so we merged them into one reusable, well-tested middleware
 *  plus a small "requireRole" helper for the rare case a route should only
 *  be reachable by one specific type of user.
 * ============================================================================
 */

const jwt = require("jsonwebtoken");

/**
 * verifyToken(req, res, next)
 * -----------------------------------------------------------------------
 * Checks that the incoming request carries a valid JWT in its
 * "Authorization" header. If it does, the decoded token payload is
 * attached to req.user so that every route handler AFTER this middleware
 * can read "who is making this request" via req.user.
 */
const verifyToken = (req, res, next) => {
  // Browsers/clients are expected to send the token like this:
  //   Authorization: <token>
  const token = req.headers.authorization;

  // No token at all => the user never logged in (or forgot to attach it).
  if (!token) {
    return res
      .status(401) // 401 = "Unauthorized"
      .send({ message: "Inadequate permissions, please login first." });
  }

  try {
    // jwt.verify() checks the token's signature against our secret key.
    // If someone tampered with the token, or it was signed with a
    // different key, or it has expired, this line THROWS an error - which
    // is why it lives inside a try/catch block.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Make the decoded data (e.g. { id, role }) available to every route
    // handler that runs after this middleware.
    req.user = decoded;

    // Everything checked out - let the request continue to the actual
    // route handler.
    next();
  } catch (error) {
    return res.status(401).send({ message: "Invalid or expired token." });
  }
};

/**
 * requireRole(role)
 * -----------------------------------------------------------------------
 * A "middleware factory" - a function that RETURNS a middleware. This lets
 * us write things like `requireRole("admin")` on a specific route to make
 * sure only an admin's token is accepted there.
 *
 * Must be used AFTER verifyToken, because it relies on req.user already
 * being set.
 *
 * @param {String} role - e.g. "admin", "doctor", "nurse", "patient"
 */
const requireRole = (role) => (req, res, next) => {
  if (!req.user || req.user.role !== role) {
    return res
      .status(403) // 403 = "Forbidden" (we know who you are, but you can't do this)
      .send({ message: `Only a ${role} can perform this action.` });
  }
  next();
};

module.exports = { verifyToken, requireRole };
