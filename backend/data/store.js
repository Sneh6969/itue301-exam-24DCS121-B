// In-memory data store used by Task 3 (/api/v1/*) routes.
// This is intentionally separate from the MongoDB/Mongoose implementation (Task 5, /api/v2/*).

let doctors = [
  {
    id: "d1",
    name: "Dr. Ananya Sharma",
    email: "ananya.sharma@medcareplus.com",
    specialisation: "Cardiology",
    available: true,
  },
  {
    id: "d2",
    name: "Dr. Rohan Mehta",
    email: "rohan.mehta@medcareplus.com",
    specialisation: "Orthopedics",
    available: true,
  },
  {
    id: "d3",
    name: "Dr. Priya Nair",
    email: "priya.nair@medcareplus.com",
    specialisation: "Dermatology",
    available: false,
  },
  {
    id: "d4",
    name: "Dr. Karan Patel",
    email: "karan.patel@medcareplus.com",
    specialisation: "Pediatrics",
    available: true,
  },
  {
    id: "d5",
    name: "Dr. Meera Iyer",
    email: "meera.iyer@medcareplus.com",
    specialisation: "General Medicine",
    available: true,
  },
];

let appointments = [
  {
    id: "a1",
    patientName: "Aarav Shah",
    doctorName: "Dr. Ananya Sharma",
    date: "2026-08-25",
    timeSlot: "10:00 AM",
    status: "confirmed",
    reason: "Routine heart checkup",
  },
  {
    id: "a2",
    patientName: "Isha Verma",
    doctorName: "Dr. Rohan Mehta",
    date: "2026-08-26",
    timeSlot: "11:30 AM",
    status: "pending",
    reason: "Knee pain follow-up",
  },
];

module.exports = { doctors, appointments };
