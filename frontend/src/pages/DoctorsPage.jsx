import { useEffect, useState } from "react";
import axios from "axios";
import "./DoctorsPage.css";

const API_BASE_URL = "http://localhost:5000/api/v1";

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${API_BASE_URL}/doctors`);
        setData(response.data.data);
      } catch (err) {
        setError(
          "Could not load doctors right now. Please make sure the backend server is running."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  return (
    <div className="page-container">
      <h2 className="section-title">Our Doctors</h2>
      <p className="section-subtitle">Meet the specialists available at MedCare Plus.</p>

      {loading && <p className="state-message">Loading doctors…</p>}

      {!loading && error && <p className="state-message state-error">{error}</p>}

      {!loading && !error && data.length === 0 && (
        <p className="state-message">No doctors found.</p>
      )}

      {!loading && !error && data.length > 0 && (
        <div className="doctor-grid">
          {data.map((doctor) => (
            <div className="doctor-card card" key={doctor.id || doctor._id}>
              <h4>{doctor.name}</h4>
              <p className="doctor-specialisation">{doctor.specialisation}</p>
              <span
                className={
                  "availability-badge " +
                  (doctor.available ? "availability-yes" : "availability-no")
                }
              >
                {doctor.available ? "Available" : "Unavailable"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorsPage;
