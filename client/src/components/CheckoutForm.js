import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

import {
  checkout,
  selectCartProducts,
  selectCheckoutMessage,
  selectLoadingCart,
} from "../features/cart/cartSlice";
import { selectUser } from "../features/users/usersSlice";

import {
  Container,
  Box,
  Avatar,
  Typography,
  Button,
  Skeleton,
} from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LoadingButton from "@mui/lab/LoadingButton";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch();

  const user = useSelector(selectUser);
  const cartProducts = useSelector(selectCartProducts);
  const checkoutMessage = useSelector(selectCheckoutMessage);
  const loadingCart = useSelector(selectLoadingCart);

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);

  const total = cartProducts
    .reduce((total, item) => total + item.price * item.quantity, 0)
    .toFixed(2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        receipt_email: user.user.email,
      },
      redirect: "if_required",
    });

    if (error?.type === "card_error" || error?.type === "validation_error") {
      setMessage(error.message);
      setIsSuccessful(false);
    } else if (!error) {
      dispatch(checkout(user.user.cart_id));
      setMessage("Payment succeeded!");
      setIsSuccessful(true);
    } else {
      setMessage("An unexpected error occurred.");
      setIsSuccessful(false);
    }

    setIsLoading(false);
  };

  return (
    <Container component="main" maxWidth="xs">
      {isSuccessful ? (
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar sx={{ m: 2, bgcolor: "limegreen" }}>
            <CheckCircleIcon />
          </Avatar>
          <Typography variant="h5" sx={{ fontFamily: "Montserrat", fontSize: "2rem" }}>
            Thank You!
          </Typography>
          <Typography variant="body1">Order Submitted Successfully</Typography>
          <Typography
            variant="body1"
            sx={{
              display: "inline-flex",
              fontWeight: "bold",
              fontFamily: "quicksand",
              marginBottom: "1em",
              fontSize: "1.1rem",
            }}
          >
            Order Number:{" "}
            {loadingCart ? (
              <Skeleton variant="text" width={20} sx={{ ml: "0.2em" }} />
            ) : (
              checkoutMessage.order?.order_number
            )}
          </Typography>
          <Button component={Link} to="/" variant="contained">
            Continue Shopping
          </Button>
        </Box>
      ) : (
        <Box
          component="form"
          onSubmit={handleSubmit}
          display="flex"
          flexDirection="column"
          alignItems="center"
        >
          <Avatar sx={{ m: 2, bgcolor: "secondary.main" }}>
            <PaymentIcon />
          </Avatar>
          <Typography variant="subtitle2" align="left" width="100%">
            Sample: 4242 4242 4242 4242 | 04/42 | 424
          </Typography>
          <PaymentElement />
          <LoadingButton
            variant="contained"
            type="submit"
            disabled={isLoading || !stripe || !elements}
            loading={isLoading}
            fullWidth
            sx={{ mt: "1.5em" }}
          >
            Pay ${total}
          </LoadingButton>
          {message && (
            <Typography sx={{ color: "tomato", pt: "0.75em" }}>{message}</Typography>
          )}
        </Box>
      )}
    </Container>
  );
};

export default CheckoutForm;
