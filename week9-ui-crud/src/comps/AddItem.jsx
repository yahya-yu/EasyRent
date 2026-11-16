
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Container } from "reactstrap";
import { addItem } from "../slice/itemSlice.jsx";
import { currentUser } from "../data/sampleData.jsx";
import ItemForm from "./ItemForm";

export default function AddItem() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const initialValues = {
        name: "",
        description: "",
        category: "",
        pricePerDay: "",
        condition: "Good",
        isAvailable: true,
        locationName: "",
        imageUrl: "",
    };

    const handleSave = (values) => {
        const newItem = {
            ...values,
            id: Date.now(),
            owner: currentUser,
        };

        dispatch(addItem(newItem));
        navigate("/items/" + newItem.id);
    };

    return (
        <Container className="col-lg-7 ms-0">
            <h2 className="mb-3">Add an Item</h2>
            <ItemForm initialValues={initialValues} buttonText="Publish Item" onSave={handleSave} />
        </Container>
    );
}
