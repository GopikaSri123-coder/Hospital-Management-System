import DoctorCard from "../components/DoctorCard";

function Doctors() {
  const doctors = [
    {
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
      name: "Dr. John Smith",
      specialty: "Cardiologist",
      experience: "12 Years",
      qualification: "MBBS, MD"
    },
    {
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80",
      name: "Dr. Sarah Wilson",
      specialty: "Neurologist",
      experience: "10 Years",
      qualification: "MBBS, DM"
    },
    {
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
      name: "Dr. David Kumar",
      specialty: "Pediatrician",
      experience: "8 Years",
      qualification: "MBBS, DCH"
    },
    {
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80",
      name: "Dr. Priya Sharma",
      specialty: "Dermatologist",
      experience: "9 Years",
      qualification: "MBBS, DDVL"
    }
  ];

  return (
    <section id="doctors" className="doctors-section">
      <h2>Our Expert Doctors</h2>

      <p className="doctor-description">
        Meet our experienced specialists dedicated to providing
        exceptional healthcare services.
      </p>

      <div className="doctors-container">
        {doctors.map((doctor, index) => (
          <DoctorCard
            key={index}
            image={doctor.image}
            name={doctor.name}
            specialty={doctor.specialty}
            experience={doctor.experience}
            qualification={doctor.qualification}
          />
        ))}
      </div>
    </section>
  );
}

export default Doctors;