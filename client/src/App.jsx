import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import DoctorList from "./components/DoctorList";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";

const App = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Doctor Appointment Management Portal</h1>
        <nav>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Doctors
          </NavLink>
          <NavLink
            to="/book"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Book Appointment
          </NavLink>
          <NavLink
            to="/appointments"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Appointments
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<DoctorList />} />
          <Route path="/book" element={<AppointmentForm />} />
          <Route path="/appointments" element={<AppointmentList />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;


