/**
 * ============================================================================
 *  src/Redux/auth/types.js
 * ============================================================================
 *  Redux "action types" are just plain string constants used to identify
 *  WHICH action is being dispatched/handled. We define them as exported
 *  constants (instead of writing the raw string everywhere) so that a
 *  typo becomes an "undefined is not X" error instead of a silent bug -
 *  e.g. `types.LOGIN_ADMIN_SUCCES` (missing an S) would fail to import,
 *  whereas the equivalent typo in a raw string would just silently never
 *  match in the reducer.
 *
 *  Naming convention used throughout this project:
 *    <ACTION>_REQUEST -> dispatched right before the API call starts
 *    <ACTION>_SUCCESS -> dispatched when the API call succeeds
 *    <ACTION>_ERROR   -> dispatched when the API call fails
 * ============================================================================
 */

export const LOGIN_NURSE_REQUEST = "LOGIN_NURSE_REQUEST";
export const LOGIN_NURSE_ERROR = "LOGIN_NURSE_ERROR";
export const LOGIN_NURSE_SUCCESS = "LOGIN_NURSE_SUCCESS";

export const LOGIN_DOCTOR_SUCCESS = "LOGIN_DOCTOR_SUCCESS";
export const LOGIN_DOCTOR_ERROR = "LOGIN_DOCTOR_ERROR";
export const LOGIN_DOCTOR_REQUEST = "LOGIN_DOCTOR_REQUEST";

export const LOGIN_ADMIN_ERROR = "LOGIN_ADMIN_ERROR";
export const LOGIN_ADMIN_SUCCESS = "LOGIN_ADMIN_SUCCESS";
export const LOGIN_ADMIN_REQUEST = "LOGIN_ADMIN_REQUEST";

export const AUTH_LOGOUT = "AUTH_LOGOUT";

export const REGISTER_DOCTOR_SUCCESS = "REGISTER_DOCTOR_SUCCESS";
export const REGISTER_DOCTOR_ERROR = "REGISTER_DOCTOR_ERROR";
export const REGISTER_DOCTOR_REQUEST = "REGISTER_DOCTOR_REQUEST";

export const REGISTER_NURSE_SUCCESS = "REGISTER_NURSE_SUCCESS";
export const REGISTER_NURSE_ERROR = "REGISTER_NURSE_ERROR";
export const REGISTER_NURSE_REQUEST = "REGISTER_NURSE_REQUEST";

export const REGISTER_ADMIN_SUCCESS = "REGISTER_ADMIN_SUCCESS";
export const REGISTER_ADMIN_ERROR = "REGISTER_ADMIN_ERROR";
export const REGISTER_ADMIN_REQUEST = "REGISTER_ADMIN_REQUEST";

export const REGISTER_AMBULANCE_SUCCESS = "REGISTER_AMBULANCE_SUCCESS";
export const REGISTER_AMBULANCE_ERROR = "REGISTER_AMBULANCE_ERROR";
export const REGISTER_AMBULANCE_REQUEST = "REGISTER_AMBULANCE_REQUEST";

export const EDIT_NURSE_SUCCESS = "EDIT_NURSE_SUCCESS";
export const EDIT_NURSE_ERROR = "EDIT_NURSE_ERROR";
export const EDIT_NURSE_REQUEST = "EDIT_NURSE_REQUEST";

export const EDIT_DOCTOR_SUCCESS = "EDIT_DOCTOR_SUCCESS";
export const EDIT_DOCTOR_ERROR = "EDIT_DOCTOR_ERROR";
export const EDIT_DOCTOR_REQUEST = "EDIT_DOCTOR_REQUEST";

export const SEND_PASSWORD_SUCCESS = "SEND_PASSWORD_SUCCESS";
export const SEND_PASSWORD_ERROR = "SEND_PASSWORD_ERROR";
export const SEND_PASSWORD_REQUEST = "SEND_PASSWORD_REQUEST";

export const FORGET_PASSWORD_SUCCESS = "FORGET_PASSWORD_SUCCESS";
export const FORGET_PASSWORD_REQUEST = "FORGET_PASSWORD_REQUEST";
