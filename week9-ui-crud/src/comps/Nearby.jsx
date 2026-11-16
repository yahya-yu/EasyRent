
import { Button, Card, Col, Input, Row } from "reactstrap";

// Screen only. Location will work in Week 13.

export default function Nearby() {
    return (
        <div>
            <h2 className="mb-3">Items Near Me</h2>

            <Card className="p-3">
                <Row className="align-items-center">
                    <Col md="4" className="mb-2 mb-md-0">
                        <Button color="primary" type="button">Find items near me</Button>
                    </Col>
                    <Col md="4">
                        <Input type="select">
                            <option>Within 5 km</option>
                            <option>Within 10 km</option>
                            <option>Within 25 km</option>
                        </Input>
                    </Col>
                </Row>
            </Card>
        </div>
    );
}
