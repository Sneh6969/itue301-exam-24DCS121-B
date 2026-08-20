// Task 5 — Mongoose-backed routes.
// Kept separate from routes/appointments.js (Task 3, in-memory) on purpose.
// Mounted at /api/v2 in server.js
const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

// ---------- Patients ----------

// POST /api/v2/patients -> create a patient (validates schema)
router.post("/patients", async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({ success: true, data: patient });
  } catch (err) {
    next(err); // ValidationError / duplicate key handled by global error handler
  }
});

// GET /api/v2/patients -> list all patients
router.get("/patients", async (req, res, next) => {
  try {
    const patients = await Patient.find();
    res.status(200).json({ success: true, count: patients.length, data: patients });
  } catch (err) {
    next(err);
  }
});

// ---------- Doctors ----------

// POST /api/v2/doctors -> create a doctor
router.post("/doctors", async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({ success: true, data: doctor });
  } catch (err) {
    next(err);
  }
});

// GET /api/v2/doctors -> list all doctors
router.get("/doctors", async (req, res, next) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json({ success: true, count: doctors.length, data: doctors });
  } catch (err) {
    next(err);
  }
});

// ---------- Appointments (with references) ----------

// POST /api/v2/appointments -> create an appointment linked to a patient & doctor
router.post("/appointments", async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
});

// GET /api/v2/appointments -> list appointments with populated patient/doctor info
router.get("/appointments", async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name specialisation");
    res.status(200).json({ success: true, count: appointments.length, data: appointments });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
