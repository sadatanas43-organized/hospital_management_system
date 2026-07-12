/**
 * ============================================================================
 *  src/Redux/Datas/reducer.js
 * ============================================================================
 *  Manages Redux state for everything that isn't login/registration: beds,
 *  patients, appointments, and the dashboard summary numbers. See
 *  src/Redux/auth/reducer.js for a general explanation of how reducers work.
 *
 *  BUG FIX vs the original version:
 *  The DISCHARGE_PATIENT_SUCCESS case used to compute an updated `beds`
 *  array into a local variable called `data` but then never returned it -
 *  there was no `return` or `break`, so execution "fell through" straight
 *  into the next case (DELETE_APPOINTMENT_SUCCESS) and used ITS return
 *  value instead. The practical effect was that discharging a patient never
 *  actually updated the beds shown in Redux state. Fixed below by properly
 *  returning the updated `beds` array.
 * ============================================================================
 */

import * as types from "./types";

const initialState = {
  loading: false,
  error: false,
  reports: [],
  beds: [],
  doctors: [],
  patients: [],
  nurses: [],
  dashboard: [],
  Appointments: [],
};

export default function dataReducer(state = initialState, { type, payload }) {
  switch (type) {
    case types.GET_BED_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case types.GET_BED_SUCCESS:
      return {
        ...state,
        loading: false,
        beds: payload,
      };

    case types.GET_PATIENT_SUCCESS:
      return {
        ...state,
        loading: false,
        patients: payload,
      };

    case types.GET_ALLDATA_SUCCESS:
      return {
        ...state,
        loading: false,
        dashboard: payload,
      };

    case types.DISCHARGE_PATIENT_SUCCESS: {
      // Replace the one bed that was just discharged with its updated
      // version (occupied: "available", no patientID), leaving every other
      // bed untouched.
      const updatedBeds = state.beds.map((bed) =>
        bed._id === payload.bed._id ? payload.bed : bed
      );
      return {
        ...state,
        beds: updatedBeds,
      };
    }

    case types.DELETE_APPOINTMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        Appointments: state.Appointments.filter((ele) => ele._id !== payload),
      };

    case types.GET_APPOINTMENT_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        Appointments: payload,
      };

    default:
      return state;
  }
}
