const express = require("express");
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

const router = express.Router();

// GET /api/appointments - Get all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctorId")
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/appointments - Create new appointment
router.post("/", async (req, res) => {
  const { patientName, doctorId, date, time } = req.body;

  if (!patientName || !doctorId || !date || !time) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const appointment = new Appointment({ patientName, doctorId, date, time });
    const saved = await appointment.save();
    const populated = await saved.populate("doctorId");

    res.status(201).json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;


