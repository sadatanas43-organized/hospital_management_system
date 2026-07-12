/**
 * ============================================================================
 *  controllers/bed.controller.js
 *  CRUD + a couple of hospital-specific actions for beds: checking whether
 *  a bed is free, and discharging a patient (freeing up their bed again).
 * ============================================================================
 */

const { BedModel } = require("../models/Bed.model");

/**
 * GET /beds
 * Returns every bed, with the assigned patient's info "populated" - and
 * inside that patient, their assigned doctor and nurse are populated too.
 * This nested populate saves the frontend from making three separate
 * requests just to show one bed card.
 */
const getAllBeds = async (req, res) => {
  try {
    const beds = await BedModel.find().populate([
      {
        path: "patientID",
        populate: { path: "docID" },
      },
      {
        path: "patientID",
        populate: { path: "nurseID" },
      },
    ]);
    res.status(200).send(beds);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /beds/single
 * Looks up ONE specific bed by its bed number + room number, and reports
 * whether it is currently available.
 */
const getSingleBed = async (req, res) => {
  const { bedNumber, roomNumber } = req.body;

  try {
    const beds = await BedModel.find({ bedNumber, roomNumber });

    if (beds.length === 0) {
      return res.send({ message: "Bed not found" });
    }

    if (beds[0].occupied === "available") {
      return res.send({ message: "Available", id: beds[0]._id });
    }

    return res.send({ message: "Occupied" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "No Bed", error: error.message });
  }
};

/**
 * POST /beds/add
 * Creates a new bed, refusing to create a duplicate bed/room combination.
 */
const addBed = async (req, res) => {
  const { bedNumber, roomNumber } = req.body;

  try {
    const existing = await BedModel.find({ bedNumber, roomNumber });

    if (existing.length > 0) {
      return res.send({ message: "Bed already present" });
    }

    const bed = new BedModel(req.body);
    await bed.save();
    return res.status(201).send({ message: "Bed added successfully", bed });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Something went wrong, unable to add Bed." });
  }
};

/**
 * PATCH /beds/:bedId
 */
const updateBed = async (req, res) => {
  const id = req.params.bedId;
  const payload = req.body;

  try {
    const bed = await BedModel.findByIdAndUpdate(id, payload, { new: true });

    if (!bed) {
      return res.status(404).send({ msg: `Bed with id ${id} not found` });
    }

    return res.status(200).send(`Bed with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: error.message });
  }
};

/**
 * PUT /beds/discharge
 * Marks a patient as discharged from a specific bed:
 *   1. Applies whatever fields were sent in the body (e.g. occupied:"available").
 *   2. Explicitly REMOVES the patientID reference using $unset, so the bed
 *      no longer points at a patient who has left.
 */
const dischargeBed = async (req, res) => {
  const { _id } = req.body;

  try {
    const bed = await BedModel.findById(_id);
    if (!bed) {
      return res.status(404).send({ message: "Bed not found" });
    }

    // Apply any other fields sent in the body (e.g. new "occupied" status).
    await BedModel.findByIdAndUpdate(_id, req.body);

    // $unset removes the patientID field entirely from the document,
    // rather than just setting it to null/empty - this is the correct way
    // to "clear" a reference field in MongoDB.
    await BedModel.updateOne({ _id }, { $unset: { patientID: 1 } });

    const updatedBed = await BedModel.findById(_id);
    return res.status(200).send({ message: "Bed updated", bed: updatedBed });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: error.message });
  }
};

/**
 * DELETE /beds/:bedId
 */
const deleteBed = async (req, res) => {
  const id = req.params.bedId;

  try {
    const bed = await BedModel.findByIdAndDelete(id);

    if (!bed) {
      return res.status(404).send({ msg: `Bed with id ${id} not found` });
    }

    res.status(200).send(`Bed with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = {
  getAllBeds,
  getSingleBed,
  addBed,
  updateBed,
  dischargeBed,
  deleteBed,
};
