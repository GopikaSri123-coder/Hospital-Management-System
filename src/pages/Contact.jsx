function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Us</h2>

      <p className="contact-text">
        We're here to help. Reach out to us for appointments,
        emergency services, or any healthcare inquiries.
      </p>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Hospital Information</h3>

          <p>📍 City Hospital, Coimbatore, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ cityhospital@gmail.com</p>
          <p>🕒 Open 24 Hours</p>

          <div className="working-hours">
            <h4>Working Hours</h4>
            <p>Monday - Sunday : 24/7</p>
            <p>Emergency Services Available</p>
          </div>
        </div>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;