
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, Table } from "reactstrap";
import { deleteItem } from "../slice/itemSlice.jsx";
import { currentUser } from "../data/sampleData.jsx";

export default function MyListings() {
    const myItems = useSelector((state) => state.myitem.items);
    const dispatch = useDispatch();

    const handleDelete = (itemId) => {
        dispatch(deleteItem(itemId));
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>My Listings</h2>
                <Button tag={Link} to="/items/new" color="primary">+ Add Item</Button>
            </div>

            <Table striped bordered hover responsive className="bg-white">
                <thead className="table-dark">
                    <tr>
                        <th>NAME</th>
                        <th>CATEGORY</th>
                        <th>PRICE / DAY</th>
                        <th>AVAILABLE</th>
                        <th>ACTION</th>
                    </tr>
                </thead>

                <tbody>
                    {myItems
                        .filter((item) => item.owner === currentUser)
                        .map((item) => (
                            <tr key={item.id}>
                                <td><Link to={"/items/" + item.id}>{item.name}</Link></td>
                                <td>{item.category}</td>
                                <td>{item.pricePerDay} OMR</td>
                                <td>{item.isAvailable ? "Yes" : "No"}</td>
                                <td>
                                    <Link
                                        className="btn btn-primary btn-sm me-2"
                                        to={"/items/" + item.id + "/edit"}
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                </tbody>
            </Table>
        </div>
    );
}
