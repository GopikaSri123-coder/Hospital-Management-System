function Hero() {
  const handleAppointment = () => {
    const appointmentSection = document.getElementById("appointment");

    if (appointmentSection) {
      appointmentSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Welcome to City Hospital</h1>

        <p>
          Advanced Healthcare Services with Expert Doctors,
          Modern Technology and 24/7 Emergency Care.
        </p>

        <div className="hero-buttons">
          <button
            className="btn-primary"
            onClick={handleAppointment}
          >
            Book Appointment
          </button>

          <button className="btn-secondary">
            Emergency Care
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat-box">
            <h2>100+</h2>
            <p>Doctors</p>
          </div>

          <div className="stat-box">
            <h2>50K+</h2>
            <p>Patients</p>
          </div>

          <div className="stat-box">
            <h2>24/7</h2>
            <p>Emergency</p>
          </div>

          <div className="stat-box">
            <h2>15+</h2>
            <p>Departments</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;