
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Card, CardBody, CardImg, Col, FormGroup, Input, Label, Row, Table } from "reactstrap";
import { deleteItem } from "../slice/itemSlice.jsx";
import { currentUser } from "../data/sampleData.jsx";

export default function ItemDetails() {
    const { id } = useParams();
    const myItems = useSelector((state) => state.myitem.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const item = myItems.find((item) => item.id === Number(id));

    if (!item) {
        return <p>Item not found.</p>;
    }

    const handleDelete = () => {
        dispatch(deleteItem(item.id));
        navigate("/my-listings");
    };

    return (
        <Row>
            <Col lg="8" className="mb-4">
                <Card>
                    {item.imageUrl ? (
                        <CardImg top src={item.imageUrl} alt={item.name} style={{ height: "340px" }} />
                    ) : (
                        <div className="no-photo">No photo</div>
                    )}
                    <CardBody>
                        <h2>{item.name}</h2>
                        <h4 className="price">{item.pricePerDay} OMR / day</h4>
                        <p>{item.description}</p>

                        <Table borderless size="sm">
                            <tbody>
                                <tr><th>Category</th><td>{item.category}</td></tr>
                                <tr><th>Condition</th><td>{item.condition}</td></tr>
                                <tr><th>Location</th><td>{item.locationName}</td></tr>
                                <tr><th>Owner</th><td>{item.owner}</td></tr>
                                <tr><th>Available</th><td>{item.isAvailable ? "Yes" : "No"}</td></tr>
                            </tbody>
                        </Table>
                    </CardBody>
                </Card>
            </Col>

            <Col lg="4">
                <Card className="p-4">
                    {item.owner === currentUser ? (
                        <div>
                            <h4>This is your item</h4>
                            <Button tag={Link} to={"/items/" + item.id + "/edit"} color="primary" className="me-2">
                                Edit
                            </Button>
                            <Button color="danger" onClick={handleDelete}>
                                Delete
                            </Button>
                        </div>
                    ) : (
                        <div>
                            <h4>Request to Rent</h4>
                            <FormGroup>
                                <Label>Start Date</Label>
                                <Input type="date" />
                            </FormGroup>
                            <FormGroup>
                                <Label>End Date</Label>
                                <Input type="date" />
                            </FormGroup>
                            <Button color="primary">Send Request</Button>
                        </div>
                    )}
                </Card>
            </Col>
        </Row>
    );
}
