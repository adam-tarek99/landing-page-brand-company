import { Button, Container, Form } from "react-bootstrap";
import "../styles/Contact.css";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useState } from "react";

const Contact = () => {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
  return (
    <section className="contact" id="contact-section">
      <div className="header-section">
        <h2 className="head-section">Contact us</h2>
      </div>

      <Container className="d-flex justify-content-center align-items-center flex-wrap gap-5">
        <div className="left">
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Your Name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="name@example.com"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="message">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} required />
            </Form.Group>
            <Button className="btn-submit" type="submit">
              Submit
            </Button>
          </Form>
        </div>
        <div className="right">
          <div className="phone">
            <a href="#">01028283777</a>
          </div>
          <div className="social">
            <a href="#">
              <FaFacebook className="me-2" />
            </a>

            <a href="#">
              <FaInstagram className="me-2" />
            </a>

            <a href="#">
              <FaWhatsapp className="me-2" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
