import { Container } from "react-bootstrap";
import AppCards from "../component/AppCard";
import img1 from "../assets/services/1.jpg";
import img2 from "../assets/services/2.jpg";
import img3 from "../assets/services/3.jpg";
import img4 from "../assets/services/4.jpg";
import img5 from "../assets/services/5.jpg";
import img6 from "../assets/services/6.jpg";

const Services = () => {
  return (
    <section className="services" id="service-section">
      <Container>
        <div className="header-section">
          <h2 className="head-section">Our Services</h2>
        </div>
        <div
          className="servicesCards d-flex justify-content-center gap-5 flex-wrap mt-5"
          id="service-section"
        >
          <AppCards
            data={{
              image: img1,
              title: "Branding & Identity Design",
              text: "Logo design & brand guidelines. Business cards, stationery & packaging",
            }}
          />
          <AppCards
            data={{
              image: img2,
              title: "Social Media Management",
              text: "Analytics, strategy & page optimization. Content creation, posting & audience engagement",
            }}
          />
          <AppCards
            data={{
              image: img3,
              title: "Digital Marketing",
              text: "marketing & campaigns. Paid ads (Facebook, Instagram)",
            }}
          />
          <AppCards
            data={{
              image: img4,
              title: "Graphic Design & Content",
              text: "Social media designs & ad visuals. Posters, flyers & brochures",
            }}
          />
          <AppCards
            data={{
              image: img5,
              title: "Printing & Production Services",
              text: "outdoor advertising (banners, billboards). Packaging & labeling solutions",
            }}
          />
          <AppCards
            data={{
              image: img6,
              title: "Photography & Videography",
              text: "Product photography & commercial shoots. Editing, retouching & color grading",
            }}
          />
        </div>
      </Container>
    </section>
  );
};

export default Services;
