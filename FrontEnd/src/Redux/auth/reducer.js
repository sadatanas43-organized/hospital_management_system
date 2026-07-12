/**
 * ============================================================================
 *  src/Redux/auth/reducer.js
 * ============================================================================
 *  A "reducer" is a pure function: (currentState, action) => newState.
 *  It NEVER mutates `state` directly - it always returns a brand new object
 *  built with the spread operator (...state), which is how React/Redux
 *  detects that something changed and re-renders components.
 *
 *  This reducer manages everything related to "who is currently logged in":
 *  the loading/error status of the last login attempt, and the actual user
 *  object + JWT token once login succeeds.
 *
 *  BUG FIX vs the original version:
 *  The original code tried to share one case between three action types
 *  like this:
 *      case types.LOGIN_NURSE_REQUEST || types.LOGIN_ADMIN_REQUEST || types.LOGIN_DOCTOR_REQUEST:
 *  This does NOT do what it looks like it does. JavaScript evaluates the
 *  `||` expression once, on its own, before the switch statement ever runs -
 *  so that case label always resolves to just the very first truthy value
 *  (types.LOGIN_NURSE_REQUEST) and silently ignores the other two. The
 *  correct way to match multiple action types with the same result is to
 *  stack plain "case" labels with no `break`/`return` between them, so we
 *  use that pattern below instead.
 * ============================================================================
 */

import * as types from "./types";

// On page refresh, check if a JWT was already saved from a previous
// session so the user doesn't get logged out just by reloading the page.
const TOKEN = localStorage.getItem("token");

const initialState = {
  userLogin: { loading: false, error: false, message: "" },
  userLogout: { message: "" },
  data: {
    isAuthenticated: !!TOKEN, // !! converts a value to a plain true/false
    token: TOKEN,
    user: null,
  },
};

export default function authReducer(state = initialState, { type, payload }) {
  switch (type) {
    // --- Any role's login just started -----------------------------------
    case types.LOGIN_NURSE_REQUEST:
    case types.LOGIN_ADMIN_REQUEST:
    case types.LOGIN_DOCTOR_REQUEST:
      return {
        ...state,
        userLogin: { loading: true, error: false },
      };

    // --- Any role's login succeeded ----------------------------------------
    case types.LOGIN_NURSE_SUCCESS:
    case types.LOGIN_ADMIN_SUCCESS:
    case types.LOGIN_DOCTOR_SUCCESS:
      // Persist the JWT in localStorage so it survives page refreshes and
      // can be attached to future API requests.
      localStorage.setItem("token", payload.token);
      return {
        ...state,
        userLogin: { loading: false, error: false, message: payload.message },
        data: {
          isAuthenticated: !!payload.token,
          token: payload.token,
          user: payload.user,
        },
      };

    // --- Any role's login failed --------------------------------------------
    case types.LOGIN_NURSE_ERROR:
    case types.LOGIN_ADMIN_ERROR:
    case types.LOGIN_DOCTOR_ERROR:
      return {
        ...state,
        userLogin: { loading: false, error: true, message: payload.message },
      };

    // --- A nurse or doctor updated their own profile ------------------------
    case types.EDIT_NURSE_SUCCESS:
    case types.EDIT_DOCTOR_SUCCESS:
      return {
        ...state,
        data: { ...state.data, user: payload },
      };

    // --- Reset the login form's status message (e.g. after showing it once) -
    case "AUTH_LOGIN_RESET":
      return {
        ...state,
        userLogin: { loading: false, error: false, message: "" },
      };

    // --- User logged out -----------------------------------------------------
    case types.AUTH_LOGOUT:
      localStorage.removeItem("token");
      return {
        ...state,
        userLogin: { loading: false, error: false, message: "" },
        userLogout: { message: "Logout Successfully" },
        data: {
          isAuthenticated: false,
          token: null,
          user: null,
        },
      };

    // Any action this reducer doesn't recognise leaves the state untouched.
    default:
      return state;
  }
}
