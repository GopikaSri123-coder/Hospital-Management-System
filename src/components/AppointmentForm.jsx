import { useState } from "react";

function AppointmentForm() {
  const [appointment, setAppointment] = useState({
    patientName: "",
    age: "",
    phone: "",
    doctor: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Appointment Booked Successfully!\n\nPatient: ${appointment.patientName}\nDoctor: ${appointment.doctor}`
    );

    setAppointment({
      patientName: "",
      age: "",
      phone: "",
      doctor: "",
      date: "",
      time: ""
    });
  };

  return (
    <div className="appointment-form-container">
      <h2>Book an Appointment</h2>

      <form onSubmit={handleSubmit} className="appointment-form">

        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={appointment.patientName}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={appointment.age}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={appointment.phone}
          onChange={handleChange}
          required
        />

        <select
          name="doctor"
          value={appointment.doctor}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>
          <option value="Dr. John Smith">Dr. John Smith</option>
          <option value="Dr. Sarah Wilson">Dr. Sarah Wilson</option>
          <option value="Dr. David Kumar">Dr. David Kumar</option>
        </select>

        <input
          type="date"
          name="date"
          value={appointment.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={appointment.time}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Book Appointment
        </button>

      </form>
    </div>
  );
}

export default AppointmentForm;