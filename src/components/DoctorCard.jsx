function DoctorCard({
  image,
  name,
  specialty,
  experience,
  qualification
}) {

  const handleAppointment = () => {
    const appointmentSection =
      document.getElementById("appointment");

    if (appointmentSection) {
      appointmentSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="doctor-card">
      <img
        src={image}
        alt={name}
        className="doctor-image"
      />

      <div className="doctor-content">
        <h3>{name}</h3>

        <p className="specialty">
          {specialty}
        </p>

        <p>
          <strong>Experience:</strong> {experience}
        </p>

        <p>
          <strong>Qualification:</strong> {qualification}
        </p>

        <button
          className="doctor-btn"
          onClick={handleAppointment}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default DoctorCard;