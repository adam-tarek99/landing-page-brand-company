import { Carousel } from "react-bootstrap";
import image1 from "../assets/carousel/img-1.jpg";
import image2 from "../assets/carousel/img-2.jpg";
import image3 from "../assets/carousel/img-3.jpg";

import "../styles/Carousel.css";

const AppCarousel = () => {
  return (
    <Carousel>
      <Carousel.Item interval={5000}>
        <img src={image1} alt="First slide" />
        <div class="overlay"></div>
        <div class="overlay-2"></div>
        <Carousel.Caption>
          <h1>BRAND ..</h1>
          <h5>Turning Ideas Into Impact</h5>
          <p>Creative designs that grab attention and tell your story</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item interval={5000}>
        <img src={image2} alt="tow slide" />
        <div class="overlay"></div>
        <div class="overlay-2"></div>
        <Carousel.Caption>
          <h1>BRAND ..</h1>
          <h5>Your Brand, Your Identity</h5>
          <p>We build brands that speak, inspire, and stand out.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item interval={5000}>
        <img src={image3} alt="third slide" />
        <div class="overlay"></div>
        <div class="overlay-2"></div>
        <Carousel.Caption>
          <h1>BRAND ..</h1>
          <h5>Marketing That Works</h5>
          <p>Smart campaigns that reach the right people and drive results.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default AppCarousel;
