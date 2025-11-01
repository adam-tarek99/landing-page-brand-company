import { Container, Nav, Navbar } from "react-bootstrap";
import { Link as ScrollLink } from "react-scroll";
import logo from "../assets/logo.png";
import "../styles/AppNavbar.css";
import {
  FaBrush,
  FaEnvelope,
  FaHome,
  FaLightbulb,
  FaShoppingBag,
} from "react-icons/fa";
import toast from "react-hot-toast";

const AppNavbar = () => {
  return (
    <Navbar expand="lg">
      <Container>
        <Navbar.Brand href="/">
          <img src={logo} alt="Brand Logo" width="100px" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me_auto">
            <span className="line"></span>
            <Nav.Link
              as={ScrollLink}
              to="hero-section"
              smooth
              duration={500}
              offset={-70}
              className="me-3"
              href="#hero-section"
            >
              <FaHome className="me-2" />
              Home
            </Nav.Link>
            <Nav.Link
              as={ScrollLink}
              to="about-section"
              smooth
              duration={500}
              offset={-70}
              href="#about-section"
              className="me-3"
            >
              <FaLightbulb className="me-2" />
              About us
            </Nav.Link>
            <Nav.Link
              as={ScrollLink}
              to="service-section"
              smooth
              duration={500}
              offset={-70}
              href="#service-section"
              className="me-3"
            >
              <FaBrush className="me-2" />
              Services
            </Nav.Link>
            <Nav.Link
              as={ScrollLink}
              to="contact-section"
              smooth
              duration={500}
              offset={-70}
              href="#contact-section"
              className="me-3"
            >
              <FaEnvelope className="me-2" />
              Contact us
            </Nav.Link>
            <Nav.Link
              href="#store"
              className="store"
              onClick={() => toast.error("coming soon...")}
            >
              <FaShoppingBag className="me-2" />
              Store
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
