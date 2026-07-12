/**
 * ============================================================================
 *  src/Routes/AllRoutes.jsx
 * ============================================================================
 *  This file is the app's "map": every URL path the app responds to, and
 *  which page component renders for it. React Router's <Routes> looks at
 *  the browser's current URL and renders whichever single <Route>'s "path"
 *  matches.
 *
 *  BUG FIX vs the original version:
 *  The original file had two lines of decorative asterisks
 *  ("******** Doctor Part ********") typed directly as plain text between
 *  <Route> elements. In React Router v6, <Routes> ONLY accepts <Route>
 *  elements (or fragments) as children - any other child, including plain
 *  text, throws a runtime error ("[Routes] is not able to render...").
 *  We replaced those lines with real JSX comments, which are invisible to
 *  React Router but still clearly label each group of routes for anyone
 *  reading the file.
 * ============================================================================
 */

import React from "react";
import { Route, Routes } from "react-router-dom";

// Shared / login pages
import DLogin from "../Pages/Dashboard/Dashboard-Login/DLogin";
import FrontPage from "../Pages/Dashboard/Main-Dashboard/GlobalFiles/FrontPage";

// Admin pages
import AddBeds from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/AddBeds";
import Add_Admin from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/Add_Admin";
import Add_Ambulance from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/Add_Ambulance";
import AddDoctor from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/Add_Doctor";
import Add_Nurse from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/Add_Nurse";
import Beds_Rooms from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/Beds_Rooms";
import Check_Payment from "../Pages/Dashboard/Main-Dashboard/AllPages/Admin/Check_Payment";

// Doctor pages
import AllReport from "../Pages/Dashboard/Main-Dashboard/AllPages/Doctor/AllReport";
import Check_Appointment from "../Pages/Dashboard/Main-Dashboard/AllPages/Doctor/Check_Appointment";
import Discharge_and_Create_Slip from "../Pages/Dashboard/Main-Dashboard/AllPages/Doctor/Discharge_and_Create_Slip";
import Doctor_Profile from "../Pages/Dashboard/Main-Dashboard/AllPages/Doctor/Doctor_Profile";
import Patient_Details from "../Pages/Dashboard/Main-Dashboard/AllPages/Doctor/Patient_Details";

// Nurse pages
import Add_Patient from "../Pages/Dashboard/Main-Dashboard/AllPages/Nurse/Add_Patient";
import Book_Appointment from "../Pages/Dashboard/Main-Dashboard/AllPages/Nurse/Book_Appointment";
import Nurse_Profile from "../Pages/Dashboard/Main-Dashboard/AllPages/Nurse/Nurse_Profile";

const AllRoutes = () => {
  return (
    <Routes>
      {/* ---------- Public / shared pages ---------- */}
      <Route path="/" element={<DLogin />} />
      <Route path="/dashboard" element={<FrontPage />} />

      {/* ---------- Admin pages ---------- */}
      <Route path="/addoctor" element={<AddDoctor />} />
      <Route path="/addambulance" element={<Add_Ambulance />} />
      <Route path="/addnurse" element={<Add_Nurse />} />
      <Route path="/rooms" element={<Beds_Rooms />} />
      <Route path="/admin" element={<Add_Admin />} />
      <Route path="/addbeds" element={<AddBeds />} />
      <Route path="/checkpayment" element={<Check_Payment />} />

      {/* ---------- Doctor pages ---------- */}
      <Route path="/reports" element={<AllReport />} />
      <Route path="/checkappointment" element={<Check_Appointment />} />
      <Route path="/createslip" element={<Discharge_and_Create_Slip />} />
      <Route path="/patientdetails" element={<Patient_Details />} />
      <Route path="/doctorprofile" element={<Doctor_Profile />} />

      {/* ---------- Nurse pages ---------- */}
      <Route path="/addpatient" element={<Add_Patient />} />
      <Route path="/bookappointment" element={<Book_Appointment />} />
      <Route path="/nurseprofile" element={<Nurse_Profile />} />
    </Routes>
  );
};

export default AllRoutes;
