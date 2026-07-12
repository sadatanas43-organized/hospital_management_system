/**
 * ============================================================================
 *  src/Redux/auth/action.js
 * ============================================================================
 *  These are "Redux Thunks" - functions that return ANOTHER function
 *  `(dispatch) => { ... }` instead of a plain action object. Thunks are how
 *  Redux handles asynchronous work (like calling an API): the inner
 *  function can run an `await` for an HTTP request and dispatch different
 *  actions depending on whether it succeeds or fails.
 *
 *  The general pattern used in every function below is:
 *    1. dispatch(...REQUEST)  -> tells the UI "loading has started"
 *    2. await apiClient...    -> actually call the backend
 *    3a. dispatch(...SUCCESS) -> store the result in Redux state
 *    3b. dispatch(...ERROR)   -> store the error in Redux state
 *
 *  All requests go through `apiClient` (src/api/axiosClient.js), which
 *  already knows the backend's base URL - so every call below only needs
 *  to specify the resource path (e.g. "/nurses/login"), never the full
 *  "https://..." address.
 * ============================================================================
 */

import * as types from "./types";
import apiClient from "../../api/axiosClient";

/**
 * NurseLogin(data)
 * Logs a nurse in using { nurseID, password }.
 */
export const NurseLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_NURSE_REQUEST });
    const res = await apiClient.post("/nurses/login", data);
    dispatch({
      type: types.LOGIN_NURSE_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
      },
    });
    return res.data;
  } catch (error) {
    dispatch({
      type: types.LOGIN_NURSE_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * DoctorLogin(data)
 * Logs a doctor in using { docID, password }.
 */
export const DoctorLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_DOCTOR_REQUEST });
    const res = await apiClient.post("/doctors/login", data);
    dispatch({
      type: types.LOGIN_DOCTOR_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
      },
    });
    return res.data;
  } catch (error) {
    dispatch({
      type: types.LOGIN_DOCTOR_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * AdminLogin(data)
 * Logs an admin in using { adminID, password }.
 */
export const AdminLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_ADMIN_REQUEST });
    const res = await apiClient.post("/admin/login", data);
    dispatch({
      type: types.LOGIN_ADMIN_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
      },
    });
    return res.data;
  } catch (error) {
    dispatch({
      type: types.LOGIN_ADMIN_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * DoctorRegister(data)
 * Creates a new doctor account. Returns the backend's response so the
 * calling component can show a success/error message directly.
 */
export const DoctorRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_DOCTOR_REQUEST });
    const res = await apiClient.post("/doctors/register", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_DOCTOR_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * NurseRegister(data)
 * Creates a new nurse account.
 */
export const NurseRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_NURSE_REQUEST });
    const res = await apiClient.post("/nurses/register", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_NURSE_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * AdminRegister(data)
 * Creates a new admin account.
 */
export const AdminRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_ADMIN_REQUEST });
    const res = await apiClient.post("/admin/register", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_ADMIN_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * AmbulanceRegister(data)
 * Adds a new ambulance to the fleet.
 */
export const AmbulanceRegister = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_AMBULANCE_REQUEST });
    const res = await apiClient.post("/ambulances/add", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.REGISTER_AMBULANCE_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * authLogout()
 * Clears the logged-in user from Redux state. There's no backend call here
 * because JWT logout is handled purely on the frontend by discarding the
 * stored token.
 */
export const authLogout = () => async (dispatch) => {
  try {
    dispatch({ type: types.AUTH_LOGOUT });
  } catch (error) {
    console.log(error);
  }
};

/**
 * UpdateNurse(data, id)
 * Updates one nurse's profile by their MongoDB _id.
 */
export const UpdateNurse = (data, id) => async (dispatch) => {
  try {
    dispatch({ type: types.EDIT_NURSE_REQUEST });
    const res = await apiClient.patch(`/nurses/${id}`, data);
    dispatch({ type: types.EDIT_NURSE_SUCCESS, payload: res.data.user });
  } catch (error) {
    console.log(error);
  }
};

/**
 * UpdateDoctor(data, id)
 * Updates one doctor's profile by their MongoDB _id.
 */
export const UpdateDoctor = (data, id) => async (dispatch) => {
  try {
    dispatch({ type: types.EDIT_DOCTOR_REQUEST });
    const res = await apiClient.patch(`/doctors/${id}`, data);
    dispatch({ type: types.EDIT_DOCTOR_SUCCESS, payload: res.data.user });
  } catch (error) {
    console.log(error);
  }
};

/**
 * SendPassword(data)
 * Asks the backend to email a user's ID + password directly.
 */
export const SendPassword = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.EDIT_DOCTOR_REQUEST });
    const res = await apiClient.post("/admin/password", data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

/**
 * forgetPassword(data)
 * Triggers the "forgot password" flow, which emails a fresh temporary
 * password to the given account.
 */
export const forgetPassword = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.FORGET_PASSWORD_REQUEST });
    const res = await apiClient.post("/admin/forgot", data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
