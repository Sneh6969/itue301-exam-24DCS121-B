import { useState } from "react";
import axios from "axios";
import "./BookingPage.css";

const API_BASE_URL = "http://localhost:5000/api/v1";

const TIME_SLOTS = ["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"];

function BookingPage() {
  // State 1: the form data (patient name, doctor name, date, time slot)
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    timeSlot: "",
    reason: "",
  });

  // State 2: submission feedback (success / error message shown to the user)
  const [submitStatus, setSubmitStatus] = useState(null); // { type: "success" | "error", message: string }
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitStatus(null);

    if (!formData.patientName || !formData.doctorName || !formData.date || !formData.timeSlot) {
      setSubmitStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    try {
      setSubmitting(true);
      await axios.post(`${API_BASE_URL}/appointments`, formData);
      setSubmitStatus({
        type: "success",
        message: "Appointment request submitted successfully!",
      });
      setFormData({ patientName: "", doctorName: "", date: "", timeSlot: "", reason: "" });
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong while booking. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-container">
      <h2 className="section-title">Book an Appointment</h2>
      <p className="section-subtitle">Fill in the details below to schedule your visit.</p>

      <div className="booking-layout">
        <form className="booking-form card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="patientName">Patient Name</label>
            <input
              id="patientName"
              name="patientName"
              type="text"
              placeholder="e.g. Aarav Shah"
              value={formData.patientName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="doctorName">Doctor Name</label>
            <input
              id="doctorName"
              name="doctorName"
              type="text"
              placeholder="e.g. Dr. Ananya Sharma"
              value={formData.doctorName}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="timeSlot">Time Slot</label>
              <select
                id="timeSlot"
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
              >
                <option value="">Select a time</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reason">Reason for Visit (optional)</label>
            <textarea
              id="reason"
              name="reason"
              rows="3"
              placeholder="Briefly describe your symptoms or reason for the visit"
              value={formData.reason}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Booking…" : "Confirm Booking"}
          </button>

          {submitStatus && (
            <p className={"form-feedback form-feedback-" + submitStatus.type}>
              {submitStatus.message}
            </p>
          )}
        </form>

        {/* Live preview driven by state, showing the state change as the user types */}
        <aside className="booking-preview card">
          <h4>Live Preview</h4>
          <p className="preview-row">
            <span>Patient</span>
            <strong>{formData.patientName || "—"}</strong>
          </p>
          <p className="preview-row">
            <span>Doctor</span>
            <strong>{formData.doctorName || "—"}</strong>
          </p>
          <p className="preview-row">
            <span>Date</span>
            <strong>{formData.date || "—"}</strong>
          </p>
          <p className="preview-row">
            <span>Time Slot</span>
            <strong>{formData.timeSlot || "—"}</strong>
          </p>
        </aside>
      </div>
    </div>
  );
}

export default BookingPage;
