
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Button, FormGroup, Label } from "reactstrap";
import * as yup from "yup";
import { categories, conditions } from "../data/sampleData.jsx";

// The same form is used by AddItem and EditItem.

const validationSchema = yup.object({
    name: yup
        .string()
        .trim()
        .required("Item name cannot be blank"),

    description: yup
        .string()
        .trim()
        .required("Description cannot be blank"),

    category: yup
        .string()
        .required("Please select a category!"),

    pricePerDay: yup
        .number()
        .typeError("Price must be a number")
        .positive("Price must be positive")
        .required("Price cannot be blank"),

    locationName: yup
        .string()
        .trim()
        .required("Location cannot be blank"),
});

export default function ItemForm({ initialValues, buttonText, onSave }) {
    const handleSubmit = (values) => {
        onSave({
            ...values,
            name: values.name.trim(),
            pricePerDay: Number(values.pricePerDay),
        });
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            <Form className="card p-4">
                <FormGroup>
                    <Label for="name">Item Name</Label>
                    <Field id="name" name="name" type="text" className="form-control" />
                    <ErrorMessage name="name" component="p" className="text-danger" />
                </FormGroup>

                <FormGroup>
                    <Label for="description">Description</Label>
                    <Field id="description" name="description" as="textarea" rows="3" className="form-control" />
                    <ErrorMessage name="description" component="p" className="text-danger" />
                </FormGroup>

                <FormGroup>
                    <Label for="category">Category</Label>
                    <Field id="category" name="category" as="select" className="form-control">
                        <option value="">Select category</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </Field>
                    <ErrorMessage name="category" component="p" className="text-danger" />
                </FormGroup>

                <FormGroup>
                    <Label for="pricePerDay">Price per Day (OMR)</Label>
                    <Field id="pricePerDay" name="pricePerDay" type="number" min="0" step="any" className="form-control" />
                    <ErrorMessage name="pricePerDay" component="p" className="text-danger" />
                </FormGroup>

                <FormGroup>
                    <Label>Condition</Label>
                    <div>
                        {conditions.map((condition) => (
                            <label key={condition} className="me-3">
                                <Field type="radio" name="condition" value={condition} /> {condition}
                            </label>
                        ))}
                    </div>
                </FormGroup>

                <FormGroup>
                    <label>
                        <Field type="checkbox" name="isAvailable" /> Available for rent
                    </label>
                </FormGroup>

                <FormGroup>
                    <Label for="locationName">Location</Label>
                    <Field id="locationName" name="locationName" type="text" className="form-control" />
                    <ErrorMessage name="locationName" component="p" className="text-danger" />
                </FormGroup>

                <FormGroup>
                    <Label for="imageUrl">Picture Link (optional)</Label>
                    <Field id="imageUrl" name="imageUrl" type="text" className="form-control" />
                </FormGroup>

                <FormGroup>
                    <Button color="primary" type="submit">
                        {buttonText}
                    </Button>
                </FormGroup>
            </Form>
        </Formik>
    );
}
