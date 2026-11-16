
import { Card, CardBody, CardText, CardTitle, Col, Row } from "reactstrap";

// TODO: put your real names here.
const team = [
    { name: "Student 1 Name", role: "Backend and Docker" },
    { name: "Student 2 Name", role: "Frontend, testing and Figma" },
];

export default function About() {
    return (
        <div>
            <h2>About EasyRent</h2>
            <p>EasyRent lets people rent everyday items from others near them.</p>

            <h4 className="mt-4 mb-3">Team</h4>
            <Row>
                {team.map((person) => (
                    <Col key={person.name} md="6" lg="4" className="mb-3">
                        <Card>
                            <CardBody>
                                <CardTitle tag="h5">{person.name}</CardTitle>
                                <CardText className="text-muted">{person.role}</CardText>
                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
}
