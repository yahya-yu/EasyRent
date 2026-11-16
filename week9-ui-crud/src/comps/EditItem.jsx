
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Container } from "reactstrap";
import { updateItem } from "../slice/itemSlice.jsx";
import ItemForm from "./ItemForm";

export default function EditItem() {
    const { id } = useParams();
    const myItems = useSelector((state) => state.myitem.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const item = myItems.find((item) => item.id === Number(id));

    if (!item) {
        return <p>Item not found.</p>;
    }

    const handleSave = (values) => {
        dispatch(updateItem(values));
        navigate("/items/" + item.id);
    };

    return (
        <Container className="col-lg-7 ms-0">
            <h2 className="mb-3">Edit Item</h2>
            <ItemForm initialValues={item} buttonText="Save Changes" onSave={handleSave} />
        </Container>
    );
}
