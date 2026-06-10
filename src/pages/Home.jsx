function Home() {
  return (
    <section id="home" className="home-section">
      <div className="about-hospital">
        <h2>About City Hospital</h2>

        <p>
          City Hospital is one of the leading multi-speciality hospitals
          providing world-class healthcare services with modern medical
          technology and experienced doctors. Our mission is to deliver
          quality treatment and compassionate care to every patient.
        </p>
      </div>

      <div className="services-section">
        <h2>Our Services</h2>

        <div className="services-container">
          <div className="service-card">
            <h3>🩺 General Checkup</h3>
            <p>
              Comprehensive health checkups and preventive care services.
            </p>
          </div>

          <div className="service-card">
            <h3>🚑 Emergency Care</h3>
            <p>
              24/7 emergency services with advanced life support facilities.
            </p>
          </div>

          <div className="service-card">
            <h3>💊 Pharmacy</h3>
            <p>
              In-house pharmacy providing medicines round the clock.
            </p>
          </div>

          <div className="service-card">
            <h3>🔬 Laboratory</h3>
            <p>
              Advanced diagnostic and laboratory testing services.
            </p>
          </div>
        </div>
      </div>

      <div className="why-choose-us">
        <h2>Why Choose Us?</h2>

        <div className="features-container">
          <div className="feature-box">
            <h3>👨‍⚕️ Expert Doctors</h3>
            <p>Highly qualified and experienced specialists.</p>
          </div>

          <div className="feature-box">
            <h3>🏥 Modern Facilities</h3>
            <p>State-of-the-art medical equipment and infrastructure.</p>
          </div>

          <div className="feature-box">
            <h3>⏰ 24/7 Support</h3>
            <p>Round-the-clock emergency and patient care services.</p>
          </div>

          <div className="feature-box">
            <h3>❤️ Patient Care</h3>
            <p>Personalized treatment focused on patient well-being.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;