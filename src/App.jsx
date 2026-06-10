import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Departments from "./pages/Departments";
import Appointment from "./pages/Appointment";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <main>
        <Home />
        <Doctors />
        <Departments />
        <Appointment />
        <Dashboard />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;