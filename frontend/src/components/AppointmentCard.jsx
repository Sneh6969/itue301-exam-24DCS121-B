import "./AppointmentCard.css";

/**
 * AppointmentCard
 * Props:
 *  - patientName (string)
 *  - doctorName  (string)
 *  - date        (string)
 *  - timeSlot    (string)
 *  - status      ("pending" | "confirmed" | "cancelled")
 *
 * Displays all five values. The status badge's CSS class changes
 * depending on its value.
 */
function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  // status -> CSS class mapping
  const statusClassMap = {
    confirmed: "status-badge status-confirmed",
    pending: "status-badge status-pending",
    cancelled: "status-badge status-cancelled",
  };

  const statusClass = statusClassMap[status] || "status-badge";

  return (
    <div className="appointment-card card">
      <div className="appointment-card-header">
        <h4>{patientName}</h4>
        <span className={statusClass}>{status}</span>
      </div>

      <div className="appointment-card-row">
        <span className="appointment-card-label">Doctor</span>
        <span className="appointment-card-value">{doctorName}</span>
      </div>

      <div className="appointment-card-row">
        <span className="appointment-card-label">Date</span>
        <span className="appointment-card-value">{date}</span>
      </div>

      <div className="appointment-card-row">
        <span className="appointment-card-label">Time Slot</span>
        <span className="appointment-card-value">{timeSlot}</span>
      </div>
    </div>
  );
}

export default AppointmentCard;
