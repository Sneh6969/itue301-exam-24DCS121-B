// Task 5 demonstration script.
// Run with: node scripts/mongooseDemo.js  (from inside the backend/ folder)
//
// This script:
//   1. Connects to MongoDB using MONGO_URI from .env
//   2. Creates a valid Patient and Doctor (demonstrates schema working)
//   3. Creates a valid Appointment referencing them
//   4. Attempts to create an INVALID Patient (bad blood group) to demonstrate
//      validation failure and a clean, meaningful error response.

require("dotenv").config();
const mongoose = require("mongoose");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("[DEMO] Connected to MongoDB\n");

    // --- 1. Valid Patient ---
    const patient = await Patient.create({
      name: "Rina Desai",
      email: `rina.desai.${Date.now()}@example.com`, // unique each run
      phone: "9998887771",
      bloodGroup: "B+",
      age: 29,
    });
    console.log("[DEMO] Valid patient created:", patient._id.toString());

    // --- 2. Valid Doctor ---
    const doctor = await Doctor.create({
      name: "Dr. Sameer Joshi",
      email: "sameer.joshi@medcareplus.com",
      specialisation: "Neurology",
    });
    console.log("[DEMO] Valid doctor created:", doctor._id.toString());

    // --- 3. Valid Appointment referencing Patient + Doctor ---
    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      date: new Date("2026-09-01"),
      timeSlot: "3:00 PM",
      reason: "Follow-up consultation",
      // status omitted -> defaults to "pending"
    });
    console.log(
      "[DEMO] Valid appointment created:",
      appointment._id.toString(),
      "| status:",
      appointment.status
    );

    // --- 4. Validation FAILURE demo: invalid blood group ---
    console.log("\n[DEMO] Attempting to create a patient with an INVALID blood group...");
    try {
      await Patient.create({
        name: "Invalid Test Patient",
        email: `bad.bloodgroup.${Date.now()}@example.com`,
        bloodGroup: "Z+", // not in enum -> should fail
        age: 40,
      });
    } catch (err) {
      if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((e) => e.message);
        console.log("[DEMO] Validation correctly rejected the document.");
        console.log("[DEMO] Meaningful error response:", { success: false, errors: messages });
      } else {
        throw err;
      }
    }

    console.log("\n[DEMO] Done. Open MongoDB Compass/Atlas to view the created documents.");
  } catch (err) {
    console.error("[DEMO] Unexpected error:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
