
import { Link } from "react-router-dom";
import { Button, Container, Form, FormGroup, Input, Label } from "reactstrap";

// Screen only. Register will work in Week 11 with the backend.

export default function Register() {
    return (
        <Container className="col-md-6 col-lg-4 mt-5">
            <Form className="card p-4">
                <h2 className="mb-3">Create Account</h2>

                <FormGroup>
                    <Label for="name">Name</Label>
                    <Input id="name" type="text" />
                </FormGroup>

                <FormGroup>
                    <Label for="email">Email</Label>
                    <Input id="email" type="email" />
                </FormGroup>

                <FormGroup>
                    <Label for="password">Password</Label>
                    <Input id="password" type="password" />
                </FormGroup>

                <FormGroup>
                    <Button color="primary" type="button">Register</Button>
                </FormGroup>

                <p>Already have an account? <Link to="/login">Login</Link></p>
            </Form>
        </Container>
    );
}
