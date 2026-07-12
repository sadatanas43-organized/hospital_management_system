/**
 * ============================================================================
 *  controllers/report.controller.js
 *  CRUD logic for medical reports.
 * ============================================================================
 */

const { ReportModel } = require("../models/Report.model");

/**
 * GET /reports
 * Supports optional query-string filtering, e.g. ?email=someone@site.com
 */
const getAllReports = async (req, res) => {
  const query = req.query;

  try {
    const reports = await ReportModel.find(query);
    res.status(200).send(reports);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Something went wrong" });
  }
};

/**
 * POST /reports/create
 */
const createReport = async (req, res) => {
  try {
    const report = new ReportModel(req.body);
    await report.save();
    res.status(201).send({ message: "Report successfully created", report });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unable to create report." });
  }
};

/**
 * PATCH /reports/:reportId
 */
const updateReport = async (req, res) => {
  const id = req.params.reportId;
  const payload = req.body;

  try {
    const report = await ReportModel.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!report) {
      return res.status(404).send({ msg: `Report with id ${id} not found` });
    }

    res.status(200).send(`Report with id ${id} updated`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
};

/**
 * DELETE /reports/:reportId
 */
const deleteReport = async (req, res) => {
  const id = req.params.reportId;

  try {
    const report = await ReportModel.findByIdAndDelete(id);

    if (!report) {
      return res.status(404).send({ msg: `Report with id ${id} not found` });
    }

    res.status(200).send(`Report with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
};

module.exports = { getAllReports, createReport, updateReport, deleteReport };
