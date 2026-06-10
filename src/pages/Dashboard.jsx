function Dashboard() {
  return (
    <section id="dashboard" className="dashboard-section">
      <h2>Patient Dashboard</h2>

      <p className="dashboard-text">
        Monitor appointments, reports, doctors, and healthcare activities.
      </p>

      <div className="dashboard-container">
        <div className="dashboard-card">
          <h3>1500+</h3>
          <p>Total Patients</p>
        </div>

        <div className="dashboard-card">
          <h3>120+</h3>
          <p>Doctors Available</p>
        </div>

        <div className="dashboard-card">
          <h3>350+</h3>
          <p>Appointments Today</p>
        </div>

        <div className="dashboard-card">
          <h3>24/7</h3>
          <p>Emergency Service</p>
        </div>
      </div>

      <div className="dashboard-info">
        <div className="info-box">
          <h3>Upcoming Appointments</h3>
          <ul>
            <li>Dr. John Smith - 10:00 AM</li>
            <li>Dr. Sarah Wilson - 12:30 PM</li>
            <li>Dr. David Kumar - 03:00 PM</li>
          </ul>
        </div>

        <div className="info-box">
          <h3>Medical Reports</h3>
          <ul>
            <li>Blood Test Report</li>
            <li>X-Ray Report</li>
            <li>Health Checkup Report</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;