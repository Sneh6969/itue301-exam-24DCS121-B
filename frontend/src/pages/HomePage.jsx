import { Link } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";
import "./HomePage.css";

// Sample appointment data passed via props to demonstrate
// parent -> child data flow for AppointmentCard (Task 1).
const sampleAppointments = [
  {
    id: "s1",
    patientName: "Aarav Shah",
    doctorName: "Dr. Ananya Sharma",
    date: "2026-08-25",
    timeSlot: "10:00 AM",
    status: "confirmed",
  },
  {
    id: "s2",
    patientName: "Isha Verma",
    doctorName: "Dr. Rohan Mehta",
    date: "2026-08-26",
    timeSlot: "11:30 AM",
    status: "pending",
  },
  {
    id: "s3",
    patientName: "Kabir Rao",
    doctorName: "Dr. Priya Nair",
    date: "2026-08-20",
    timeSlot: "2:00 PM",
    status: "cancelled",
  },
];

function HomePage() {
  return (
    <div className="page-container">
      <section className="hero">
        <h1>Welcome to MedCare Plus</h1>
        <p className="hero-subtitle">
          Book appointments with trusted doctors, track your visit status, and manage your care —
          all in one place.
        </p>
        <div className="hero-actions">
          <Link to="/booking" className="btn btn-primary">
            Book an Appointment
          </Link>
          <Link to="/doctors" className="btn btn-outline">
            View Doctors
          </Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">Recent Appointments</h2>
        <p className="section-subtitle">A quick look at how appointment status is displayed.</p>

        <div className="appointment-grid">
          {sampleAppointments.map((appt) => (
            <AppointmentCard
              key={appt.id}
              patientName={appt.patientName}
              doctorName={appt.doctorName}
              date={appt.date}
              timeSlot={appt.timeSlot}
              status={appt.status}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
