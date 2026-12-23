import { ErrorMessage, Field, Form, Formik } from "formik";
import { Button, FormGroup, Label } from "reactstrap";
import * as yup from "yup";

const validationSchema = yup.object({
    cardName: yup
        .string()
        .trim()
        .required("Name on card cannot be blank"),

    cardNumber: yup
        .string()
        .matches(/^\d{16}$/, "Card number must be 16 digits")
        .required("Card number cannot be blank"),

    expiry: yup
        .string()
        .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry must be MM/YY")
        .required("Expiry cannot be blank"),

    cvv: yup
        .string()
        .matches(/^\d{3}$/, "CVV must be 3 digits")
        .required("CVV cannot be blank"),
});

export default function PaymentCard({ onPay, onCancel }) {
    const initialValues = {
        cardName: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
    };

    // The card details stay in this form only, they are not sent to the backend
    const handleSubmit = async () => {
        await onPay();
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {({ isSubmitting }) => (
                <Form className="card p-3 mt-3">
                    <h5>Payment Card</h5>

                    <FormGroup>
                        <Label for="cardName">Name on Card</Label>
                        <Field id="cardName" name="cardName" className="form-control" />
                        <ErrorMessage name="cardName" component="p" className="text-danger" />
                    </FormGroup>

                    <FormGroup>
                        <Label for="cardNumber">Card Number</Label>
                        <Field id="cardNumber" name="cardNumber" maxLength="16" placeholder="1234123412341234" className="form-control" />
                        <ErrorMessage name="cardNumber" component="p" className="text-danger" />
                    </FormGroup>

                    <FormGroup>
                        <Label for="expiry">Expiry Date</Label>
                        <Field id="expiry" name="expiry" maxLength="5" placeholder="MM/YY" className="form-control" />
                        <ErrorMessage name="expiry" component="p" className="text-danger" />
                    </FormGroup>

                    <FormGroup>
                        <Label for="cvv">CVV</Label>
                        <Field id="cvv" name="cvv" type="password" maxLength="3" className="form-control" />
                        <ErrorMessage name="cvv" component="p" className="text-danger" />
                    </FormGroup>

                    <div>
                        <Button color="success" type="submit" className="me-2" disabled={isSubmitting}>
                            Pay and Send
                        </Button>
                        <Button color="secondary" type="button" onClick={onCancel}>
                            Cancel
                        </Button>
                    </div>
                </Form>
            )}
        </Formik>
    );
}