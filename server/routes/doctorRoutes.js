const express = require("express");
const Doctor = require("../models/Doctor");

const router = express.Router();

// Seed some doctors (mini demo)
async function seedDoctors() {
  const count = await Doctor.countDocuments();
  if (count === 0) {
    await Doctor.insertMany([
      { name: "Dr. A. Sharma", specialization: "Cardiologist", fee: 800 },
      { name: "Dr. B. Gupta", specialization: "Dermatologist", fee: 500 },
      { name: "Dr. C. Iyer", specialization: "Pediatrician", fee: 600 },
    ]);
    console.log("Sample doctors inserted");
  }
}

seedDoctors().catch((e) => console.error("Error seeding doctors:", e));

// GET /api/doctors - Get all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ name: 1 });
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;


