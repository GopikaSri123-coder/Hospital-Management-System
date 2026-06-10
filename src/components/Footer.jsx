function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>🏥 City Hospital</h2>
          <p>
            Providing quality healthcare with experienced doctors,
            advanced medical facilities, and 24/7 emergency support.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#doctors">Doctors</a></li>
            <li><a href="#departments">Departments</a></li>
            <li><a href="#appointment">Appointment</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Departments</h3>
          <ul>
            <li>Cardiology</li>
            <li>Neurology</li>
            <li>Orthopedics</li>
            <li>Pediatrics</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 Coimbatore, Tamil Nadu</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ cityhospital@gmail.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 City Hospital. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;