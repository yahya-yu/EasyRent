
import { useState } from "react";
import { useSelector } from "react-redux";
import { Col, Input, Row } from "reactstrap";
import { categories } from "../data/sampleData.jsx";
import ItemCard from "./ItemCard";

export default function BrowseItems() {
    const myItems = useSelector((state) => state.myitem.items);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const shownItems = myItems.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "" || item.category === category)
    );

    return (
        <div>
            <h2 className="mb-3">Browse Items</h2>

            <Row className="card p-3 mb-4 flex-row">
                <Col md="8" className="mb-2 mb-md-0">
                    <Input
                        type="text"
                        placeholder="Search by name"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </Col>
                <Col md="4">
                    <Input
                        type="select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All categories</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </Input>
                </Col>
            </Row>

            <Row>
                {shownItems.map((item) => (
                    <Col key={item.id} sm="6" lg="3" className="mb-4">
                        <ItemCard item={item} />
                    </Col>
                ))}
            </Row>
        </div>
    );
}
