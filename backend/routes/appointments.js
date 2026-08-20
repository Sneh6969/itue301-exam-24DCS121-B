const express = require("express");
const router = express.Router();
const { doctors, appointments } = require("../data/store");

// GET /api/v1/appointments -> return all appointments
router.get("/appointments", (req, res) => {
  res.status(200).json({
    success: true,
    count: appointments.length,
    data: appointments,
  });
});

// POST /api/v1/appointments -> create a new appointment
router.post("/appointments", (req, res, next) => {
  try {
    const { patientName, doctorName, date, timeSlot, status, reason } = req.body;

    if (!patientName || !doctorName || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: "patientName, doctorName, date and timeSlot are required",
      });
    }

    const newAppointment = {
      id: "a" + (appointments.length + 1) + "_" + Date.now(),
      patientName,
      doctorName,
      date,
      timeSlot,
      status: status || "pending",
      reason: reason || "",
    };

    appointments.push(newAppointment);

    res.status(201).json({
      success: true,
      message: "Appointment created successfully",
      data: newAppointment,
    });
  } catch (err) {
    next(err); // forwarded to global error handler
  }
});

// GET /api/v1/doctors -> return all doctors
router.get("/doctors", (req, res) => {
  res.status(200).json({
    success: true,
    count: doctors.length,
    data: doctors,
  });
});

module.exports = router;
