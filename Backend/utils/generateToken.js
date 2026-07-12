/**
 * ============================================================================
 *  utils/generateToken.js
 * ============================================================================
 *  This small helper creates a JSON Web Token (JWT) - a signed string we
 *  hand back to the frontend after a successful login. The frontend stores
 *  it (e.g. in localStorage) and sends it back on every future request
 *  (usually in the "Authorization" header) to prove "I am already logged
 *  in, here is my proof".
 *
 *  We centralise this in one file so every route (admin, doctor, nurse,
 *  patient) creates tokens the exact same way instead of repeating the
 *  same jwt.sign(...) code four times.
 * ============================================================================
 */

// "jsonwebtoken" is the library that knows how to create and verify JWTs.
const jwt = require("jsonwebtoken");

/**
 * generateToken(payload)
 * -----------------------------------------------------------------------
 * @param {Object} payload - the data we want to embed inside the token.
 *   Example: { id: user._id, role: "doctor" }
 *   IMPORTANT: never put a password (even a hashed one) inside a token -
 *   the payload is only base64-ENCODED, not encrypted, so anyone who has
 *   the token can read its contents.
 *
 * @returns {String} a signed JWT string, valid for 24 hours.
 */
const generateToken = (payload) => {
  // jwt.sign(payload, secretKey, options) does three things:
  //   1. Takes our payload object.
  //   2. Signs it using our secret key (process.env.JWT_SECRET) so that
  //      later we can PROVE the token was issued by our own server and
  //      has not been tampered with.
  //   3. Returns the final token as a plain string.
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "24h", // token automatically becomes invalid after 24 hours
  });
};

module.exports = generateToken;
