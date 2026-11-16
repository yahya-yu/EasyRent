
import { Link } from "react-router-dom";
import { Button, Container, Form, FormGroup, Input, Label } from "reactstrap";

// Screen only. Login will work in Week 11 with the backend.

export default function Login() {
    return (
        <Container className="col-md-6 col-lg-4 mt-5">
            <Form className="card p-4">
                <h2 className="mb-3">Login</h2>

                <FormGroup>
                    <Label for="email">Email</Label>
                    <Input id="email" type="email" />
                </FormGroup>

                <FormGroup>
                    <Label for="password">Password</Label>
                    <Input id="password" type="password" />
                </FormGroup>

                <FormGroup>
                    <Button color="primary" type="button">Login</Button>
                </FormGroup>

                <p>No account? <Link to="/register">Register</Link></p>
            </Form>
        </Container>
    );
}
