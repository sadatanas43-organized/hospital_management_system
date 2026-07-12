/**
 * 
 *  src/api/axiosClient.js
 * 
 *  WHY THIS FILE EXISTS:
 *  The original project called the backend using a full URL written out
 *  by hand in over TWENTY different places (e.g.
 *  "https://zany-gray-clam-gear.cyclic.app/nurses/login"), pointing at an
 *  old, no-longer-used cloud deployment. That made it impossible to switch
 *  to a new backend (like your own local Express + MongoDB server) without
 *  editing dozens of lines across multiple files.
 *
 *  This file creates ONE shared axios instance with the backend's base URL
 *  configured in a single place. Every Redux action now imports this
 *  `apiClient` and calls, e.g., `apiClient.post("/nurses/login", data)`
 *  instead of repeating the full URL every time.
 *
 *  To point the app at a different backend, you only ever need to change
 *  ONE value: the REACT_APP_API_BASE_URL variable in your .env file.
 * 
 */

import axios from "axios";

// Create React App only exposes environment variables to the browser if
// their name starts with "REACT_APP_". We read it here, and fall back to
// "http://localhost:5000" (the Express backend's default local address)
// if no .env file/value is provided, so the app still works out of the box
// during local development.
const baseURL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

// axios.create(...) returns a pre-configured copy of axios. Every request
// made with `apiClient` automatically gets `baseURL` prepended, so callers
// only need to write the resource path (e.g. "/doctors") instead of the
// full address.
const apiClient = axios.create({
  baseURL,
});

export default apiClient;
