/**
 * ============================================================================
 *  controllers/ambulance.controller.js
 *  Simple CRUD (Create, Read, Update, Delete) logic for ambulances. No
 *  authentication/hashing needed here since ambulances aren't user accounts.
 * ============================================================================
 */

const { AmbulanceModel } = require("../models/Ambulance.model");

/**
 * GET /ambulances
 * Supports optional query-string filtering, e.g. GET /ambulances?type=ICU
 * because we pass req.query straight into .find().
 */
const getAllAmbulances = async (req, res) => {
  const query = req.query;

  try {
    const ambulances = await AmbulanceModel.find(query);
    res.status(200).send(ambulances);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /ambulances/add
 */
const addAmbulance = async (req, res) => {
  try {
    const ambulance = new AmbulanceModel(req.body);
    await ambulance.save();
    res.status(201).send("Ambulance Added Successfully");
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unable to add ambulance." });
  }
};

/**
 * PATCH /ambulances/:ambulanceId
 */
const updateAmbulance = async (req, res) => {
  const id = req.params.ambulanceId;
  const payload = req.body;

  try {
    const ambulance = await AmbulanceModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!ambulance) {
      return res.status(404).send({ msg: `Ambulance with id ${id} not found` });
    }

    res.status(200).send(`Ambulance with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /ambulances/:ambulanceId
 */
const deleteAmbulance = async (req, res) => {
  const id = req.params.ambulanceId;

  try {
    const ambulance = await AmbulanceModel.findByIdAndDelete(id);

    if (!ambulance) {
      return res.status(404).send({ msg: `Ambulance with id ${id} not found` });
    }

    res.status(200).send(`Ambulance with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllAmbulances,
  addAmbulance,
  updateAmbulance,
  deleteAmbulance,
};
