import { Card } from "react-bootstrap";
import "../styles/AppCard.css";

const AppCards = ({ data }) => {
  return (
    <Card style={{ width: "20rem" }}>
      <Card.Img variant="top" src={data.image} />
      <Card.Body>
        <Card.Title>{data.title}</Card.Title>
        <Card.Text>{data.text}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default AppCards;
