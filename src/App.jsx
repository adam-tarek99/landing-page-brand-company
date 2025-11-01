import "./App.css";
import AppNavbar from "./component/AppNavbar";
import Footer from "./component/Footer";
import About from "./Sections/About";
import Contact from "./Sections/Contact";
import Hero from "./Sections/Hero";
import Services from "./Sections/Services";

function App() {
  return (
    <>
      <AppNavbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
