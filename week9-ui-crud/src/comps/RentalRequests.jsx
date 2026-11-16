
import { Badge, Button, Table } from "reactstrap";
import { sampleRequests } from "../data/sampleData.jsx";

// Screen only for now. Accept / Reject will work in Week 11.

export default function RentalRequests() {
    const statusColor = {
        pending: "warning",
        accepted: "success",
        rejected: "danger",
    };

    return (
        <div>
            <h2 className="mb-3">Rental Requests</h2>

            <Table striped bordered hover responsive className="bg-white">
                <thead className="table-dark">
                    <tr>
                        <th>ITEM</th>
                        <th>FROM</th>
                        <th>DATES</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                    </tr>
                </thead>

                <tbody>
                    {sampleRequests.map((request) => (
                        <tr key={request.id}>
                            <td>{request.itemName}</td>
                            <td>{request.renter}</td>
                            <td>{request.startDate} to {request.endDate}</td>
                            <td>
                                <Badge color={statusColor[request.status]}>{request.status}</Badge>
                            </td>
                            <td>
                                <Button color="success" size="sm" className="me-2">Accept</Button>
                                <Button color="danger" size="sm">Reject</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
}
