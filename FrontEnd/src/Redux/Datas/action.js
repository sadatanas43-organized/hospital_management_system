/**
 * ============================================================================
 *  src/Redux/Datas/action.js
 * ============================================================================
 *  Same Redux Thunk pattern as src/Redux/auth/action.js (see the header
 *  comment there for a full explanation). This file covers everything that
 *  ISN'T login/registration: reports, beds, appointments, payments, and the
 *  admin dashboard's summary numbers.
 *
 *  Every call goes through `apiClient` (src/api/axiosClient.js), which
 *  already knows the backend's base URL, so only the resource path needs
 *  to be written here (e.g. "/beds"), never the full server address.
 * ============================================================================
 */

import * as types from "./types";
import apiClient from "../../api/axiosClient";

/**
 * CreateReport(data)
 * Creates a new medical report for a patient.
 */
export const CreateReport = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.CREATE_REPORT_REQUEST });
    const res = await apiClient.post("/reports/create", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.CREATE_REPORT_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * GetDoctorDetails()
 * Fetches every doctor. (Kept as a thunk for consistency, even though it
 * currently doesn't dispatch a SUCCESS action - see GetAllData below for a
 * fuller example of the same idea wired all the way through to Redux state.)
 */
export const GetDoctorDetails = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_DOCTOR_REQUEST });
    const res = await apiClient.get("/doctors");
    return res.data;
  } catch (error) {
    dispatch({
      type: types.GET_DOCTOR_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * AddPatients(data)
 * Registers a new patient record.
 */
export const AddPatients = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.ADD_PATIENT_REQUEST });
    const res = await apiClient.post("/patients/register", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.ADD_PATIENT_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * CreateBeds(data)
 * Creates a new bed record.
 */
export const CreateBeds = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.ADD_BED_REQUEST });
    const res = await apiClient.post("/beds/add", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.ADD_BED_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * CreatePayment(data)
 * Records a new payment against a report.
 */
export const CreatePayment = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.CREATE_PAYMENT_REQUEST });
    const res = await apiClient.post("/payments/add", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.CREATE_PAYMENT_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * GetBeds()
 * Fetches every bed and stores the result in Redux state.
 */
export const GetBeds = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_BED_REQUEST });
    const res = await apiClient.get("/beds");
    dispatch({
      type: types.GET_BED_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_BED_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * CreateBooking(data)
 * Books a new appointment.
 */
export const CreateBooking = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.CREATE_BOOKING_REQUEST });
    const res = await apiClient.post("/appointments/create", data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

/**
 * AddBed(data)
 * Also creates a new bed record (kept separate from CreateBeds above
 * because different components in the app call this specific action name -
 * both end up hitting the same "/beds/add" backend endpoint).
 */
export const AddBed = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.ADD_BEDS_REQUEST });
    const res = await apiClient.post("/beds/add", data);
    return res.data;
  } catch (error) {
    dispatch({
      type: types.ADD_BEDS_ERROR,
      payload: { message: error },
    });
  }
};

/**
 * GetSingleBed(data)
 * Looks up one bed by { bedNumber, roomNumber } and reports whether it's
 * available.
 */
export const GetSingleBed = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.GET_SINGLE_BEDS_REQUEST });
    const res = await apiClient.post("/beds/single", data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

/**
 * EditSingleBed(data, id)
 * Updates one bed by its MongoDB _id.
 */
export const EditSingleBed = (data, id) => async (dispatch) => {
  try {
    dispatch({ type: types.GET_SINGLE_BEDS_REQUEST });
    const res = await apiClient.patch(`/beds/${id}`, data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

/**
 * dischargePatient(data)
 * Discharges a patient from their bed, freeing the bed back up.
 */
export const dischargePatient = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.DISCHARGE_PATIENT_REQUEST });
    const res = await apiClient.put("/beds/discharge", data);
    dispatch({
      type: types.DISCHARGE_PATIENT_SUCCESS,
      payload: { bed: res.data.bed },
    });
  } catch (error) {
    console.log(error);
  }
};

/**
 * GetPatients()
 * Fetches every patient and stores the result in Redux state.
 */
export const GetPatients = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_PATIENT_REQUEST });
    const res = await apiClient.get("/patients");
    dispatch({
      type: types.GET_PATIENT_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    console.log(error);
  }
};

/**
 * GetAllData()
 * Fetches the admin dashboard's summary counters (total doctors, patients,
 * beds, etc) from the "/hospitals" endpoint.
 */
export const GetAllData = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_ALLDATA_REQUEST });
    const res = await apiClient.get("/hospitals");
    dispatch({
      type: types.GET_ALLDATA_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    console.log(error);
  }
};

/**
 * GetAllAppointment()
 * Fetches every appointment and stores the result in Redux state.
 */
export const GetAllAppointment = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_APPOINTMENT_DETAILS_REQUEST });
    const res = await apiClient.get("/appointments");
    dispatch({
      type: types.GET_APPOINTMENT_DETAILS_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    console.log(error);
  }
};

/**
 * DeleteAppointment(id)
 * Deletes one appointment by its MongoDB _id.
 */
export const DeleteAppointment = (id) => async (dispatch) => {
  try {
    dispatch({ type: types.DELETE_APPOINTMENT_REQUEST });
    await apiClient.delete(`/appointments/${id}`);
    dispatch({
      type: types.DELETE_APPOINTMENT_SUCCESS,
      payload: id,
    });
  } catch (error) {
    console.log(error);
  }
};

/**
 * GetAllReports()
 * Fetches every medical report.
 */
export const GetAllReports = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_REPORTS_REQUEST });
    const res = await apiClient.get("/reports");
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
