function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>🏥 City Hospital</h2>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#doctors">Doctors</a>
        </li>

        <li>
          <a href="#departments">Departments</a>
        </li>

        <li>
          <a href="#appointment">Appointment</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
          <a href="#AppointmentFrom"></a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;