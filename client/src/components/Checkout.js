import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

import { stripePromise } from "../app/App";
import CheckoutForm from "./CheckoutForm";
import {
  fetchClientSecret,
  selectClientSecret,
  selectLoadingPayment,
  selectErrorPayment,
  selectErrorMessagePayment,
} from "../features/payment/paymentSlice";

const Checkout = () => {
  const dispatch = useDispatch();

  const clientSecret = useSelector(selectClientSecret);
  const loading = useSelector(selectLoadingPayment);
  const error = useSelector(selectErrorPayment);
  const errorMsg = useSelector(selectErrorMessagePayment);

  useEffect(() => {
    dispatch(fetchClientSecret());
  }, [dispatch]);

  const stripeOptions = {
    clientSecret,
    appearance: { theme: "stripe" },
    loader: "always",
  };

  if (
    error &&
    errorMsg?.error.message === "Shipping Address Has Not Been Provided!"
  ) {
    return <Navigate to="/dashboard" />;
  }

  if (loading || error) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{ padding: { xs: "3.65em 7.3em", sm: "3.65em 9.4em" } }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      {clientSecret && (
        <Elements options={stripeOptions} stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      )}
    </>
  );
};

export default Checkout;
