import { useState } from "react";

function Appointment() {
  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Appointment Booked Successfully!\n\nPatient: ${formData.patientName}\nDoctor: ${formData.doctor}`
    );

    setFormData({
      patientName: "",
      email: "",
      phone: "",
      doctor: "",
      date: "",
      time: ""
    });
  };

  return (
    <section id="appointment" className="appointment-section">
      <h2>Book an Appointment</h2>

      <p className="appointment-text">
        Schedule your consultation with our experienced doctors.
      </p>

      <form className="appointment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={formData.patientName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>
          <option value="Dr. John Smith">
            Dr. John Smith - Cardiologist
          </option>
          <option value="Dr. Sarah Wilson">
            Dr. Sarah Wilson - Neurologist
          </option>
          <option value="Dr. David Kumar">
            Dr. David Kumar - Pediatrician
          </option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Book Appointment
        </button>
      </form>
    </section>
  );
}

export default Appointment;