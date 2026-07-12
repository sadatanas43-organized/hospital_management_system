/**
 * ============================================================================
 *  controllers/hospital.controller.js
 *  Powers the admin dashboard's summary counters (total doctors, patients,
 *  beds, etc). Rather than storing these numbers separately (which could go
 *  out of sync), we simply COUNT the real collections every time this
 *  endpoint is hit.
 * ============================================================================
 */

const { AdminModel } = require("../models/Admin.model");
const { AmbulanceModel } = require("../models/Ambulance.model");
const { AppointmentModel } = require("../models/Appointment.model");
const { BedModel } = require("../models/Bed.model");
const { DoctorModel } = require("../models/Doctor.model");
const { NurseModel } = require("../models/Nurse.model");
const { PatientModel } = require("../models/Patient.model");
const { ReportModel } = require("../models/Report.model");

/**
 * GET /hospitals
 * Returns a single object with the COUNT of every major collection.
 */
const getHospitalStats = async (req, res) => {
  try {
    // Promise.all lets us run all of these independent "count" queries at
    // the same time instead of one after another, which is much faster.
    const [admins, patients, ambulances, nurses, beds, reports, appointments, doctors] =
      await Promise.all([
        AdminModel.countDocuments(),
        PatientModel.countDocuments(),
        AmbulanceModel.countDocuments(),
        NurseModel.countDocuments(),
        BedModel.countDocuments(),
        ReportModel.countDocuments(),
        AppointmentModel.countDocuments(),
        DoctorModel.countDocuments(),
      ]);

    const data = {
      admin: admins,
      patient: patients,
      ambulance: ambulances,
      nurse: nurses,
      bed: beds,
      report: reports,
      doctor: doctors,
      appointment: appointments,
    };

    res.status(200).send({ data });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

module.exports = { getHospitalStats };
