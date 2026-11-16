
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { Button, Container, FormGroup, Label } from "reactstrap";
import * as yup from "yup";

// Screen + form checks only. Real sign-up comes with the backend.

const validationSchema = yup.object({
    name: yup
        .string()
        .trim()
        .required("Name cannot be blank"),

    email: yup
        .string()
        .email("Please enter a valid email")
        .required("Email cannot be blank"),

    password: yup
        .string()
        .min(6, "Password must be at least 6 characters")
        .required("Password cannot be blank"),
});

export default function Register() {
    const navigate = useNavigate();

    const initialValues = {
        name: "",
        email: "",
        password: "",
    };

    const handleSubmit = () => {
        navigate("/");
    };

    return (
        <Container className="col-md-6 col-lg-4 mt-5">
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                <Form className="card p-4">
                    <h2 className="mb-3">Create Account</h2>

                    <FormGroup>
                        <Label for="name">Name</Label>
                        <Field id="name" name="name" type="text" className="form-control" />
                        <ErrorMessage name="name" component="p" className="text-danger" />
                    </FormGroup>

                    <FormGroup>
                        <Label for="email">Email</Label>
                        <Field id="email" name="email" type="email" className="form-control" />
                        <ErrorMessage name="email" component="p" className="text-danger" />
                    </FormGroup>

                    <FormGroup>
                        <Label for="password">Password</Label>
                        <Field id="password" name="password" type="password" className="form-control" />
                        <ErrorMessage name="password" component="p" className="text-danger" />
                    </FormGroup>

                    <FormGroup>
                        <Button color="primary" type="submit">Register</Button>
                    </FormGroup>

                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </Form>
            </Formik>
        </Container>
    );
}
