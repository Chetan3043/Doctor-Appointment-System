import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE;

const AppointmentForm = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    doctorId: "",
    date: "",
    time: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const res = await fetch(`${API_BASE}/api/doctors`);
        const data = await res.json();
        setDoctors(data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchDoctors();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.patientName.trim()) newErrors.patientName = "Patient name is required";
    if (!form.doctorId) newErrors.doctorId = "Please select a doctor";
    if (!form.date) newErrors.date = "Please select a date";
    if (!form.time) newErrors.time = "Please select a time";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validate()) return;

    try {
      const res = await fetch(`${API_BASE}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to book appointment");
      }

      setMessage("Appointment booked successfully!");
      setForm({ patientName: "", doctorId: "", date: "", time: "" });
      setErrors({});
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section>
      <h2>Book an Appointment</h2>
      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="patientName">Patient Name</label>
          <input
            id="patientName"
            name="patientName"
            type="text"
            value={form.patientName}
            onChange={handleChange}
            placeholder="Enter patient full name"
          />
          {errors.patientName && <span className="error-text">{errors.patientName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="doctorId">Doctor</label>
          <select
            id="doctorId"
            name="doctorId"
            value={form.doctorId}
            onChange={handleChange}
          >
            <option value="">-- Select Doctor --</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name} ({doc.specialization}) - ₹{doc.fee}
              </option>
            ))}
          </select>
          {errors.doctorId && <span className="error-text">{errors.doctorId}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="time">Time</label>
            <input
              id="time"
              name="time"
              type="time"
              value={form.time}
              onChange={handleChange}
            />
            {errors.time && <span className="error-text">{errors.time}</span>}
          </div>
        </div>

        <button type="submit" className="primary-btn">
          Book Appointment
        </button>

        {message && <p className="info-text">{message}</p>}
      </form>
    </section>
  );
};

export default AppointmentForm;


