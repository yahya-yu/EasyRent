
import { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { Button, Container, FormGroup, Label } from "reactstrap";
import * as yup from "yup";

// Week 9: one account only (no backend yet).
const correctEmail = "yahya@gmail.com";
const correctPassword = "yahya954";

const validationSchema = yup.object({
    email: yup
        .string()
        .email("Please enter a valid email")
        .required("Email cannot be blank"),

    password: yup
        .string()
        .required("Password cannot be blank"),
});

export default function Login() {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const initialValues = {
        email: "",
        password: "",
    };

    const handleSubmit = (values) => {
        if (values.email === correctEmail && values.password === correctPassword) {
            navigate("/");
        } else {
            setError("Wrong email or password");
        }
    };

    return (
        <Container className="col-md-6 col-lg-4 mt-5">
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                <Form className="card p-4">
                    <h2 className="mb-3">Login</h2>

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

                    {error && <p className="text-danger">{error}</p>}

                    <FormGroup>
                        <Button color="primary" type="submit">Login</Button>
                    </FormGroup>

                    <p>No account? <Link to="/register">Register</Link></p>
                </Form>
            </Formik>
        </Container>
    );
}
