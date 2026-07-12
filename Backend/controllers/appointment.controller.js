/**
 * ============================================================================
 *  controllers/appointment.controller.js
 *  CRUD logic for appointment bookings.
 * ============================================================================
 */

const { AppointmentModel } = require("../models/Appointment.model");

/**
 * GET /appointments
 * Supports optional query-string filtering, e.g. ?department=Cardiology
 */
const getAllAppointments = async (req, res) => {
  const query = req.query;

  try {
    const appointments = await AppointmentModel.find(query);
    res.status(200).send(appointments);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /appointments/create
 */
const createAppointment = async (req, res) => {
  try {
    const appointment = new AppointmentModel(req.body);
    await appointment.save();
    res.status(201).send("Appointment successfully booked.");
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unable to book appointment." });
  }
};

/**
 * PATCH /appointments/:appointmentId
 */
const updateAppointment = async (req, res) => {
  const id = req.params.appointmentId;
  const payload = req.body;

  try {
    const appointment = await AppointmentModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!appointment) {
      return res
        .status(404)
        .send({ msg: `Appointment with id ${id} not found` });
    }

    res.status(200).send(`Appointment with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /appointments/:appointmentId
 */
const deleteAppointment = async (req, res) => {
  const id = req.params.appointmentId;

  try {
    const appointment = await AppointmentModel.findByIdAndDelete(id);

    if (!appointment) {
      return res
        .status(404)
        .send({ msg: `Appointment with id ${id} not found` });
    }

    res.status(200).send(`Appointment with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};
