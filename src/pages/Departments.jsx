function Departments() {
  const departments = [
    {
      icon: "❤️",
      name: "Cardiology",
      description: "Advanced heart care, diagnosis, and treatment by expert cardiologists."
    },
    {
      icon: "🧠",
      name: "Neurology",
      description: "Comprehensive care for brain, spine, and nervous system disorders."
    },
    {
      icon: "🦴",
      name: "Orthopedics",
      description: "Treatment for bone, joint, muscle, and sports-related injuries."
    },
    {
      icon: "👶",
      name: "Pediatrics",
      description: "Specialized healthcare services for infants, children, and adolescents."
    },
    {
      icon: "👁️",
      name: "Ophthalmology",
      description: "Complete eye care services including surgery and vision correction."
    },
    {
      icon: "🩺",
      name: "General Medicine",
      description: "Diagnosis and treatment for a wide range of health conditions."
    }
  ];

  return (
    <section id="departments" className="departments-section">
      <h2>Our Departments</h2>

      <p className="department-description">
        We provide specialized medical services across multiple departments
        with modern facilities and expert healthcare professionals.
      </p>

      <div className="departments-container">
        {departments.map((department, index) => (
          <div key={index} className="department-card">
            <div className="department-icon">
              {department.icon}
            </div>

            <h3>{department.name}</h3>

            <p>{department.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Departments;