import { useState, useEffect, forwardRef, useRef } from "react";
import { useSelector } from "react-redux";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

import {
  selectAllErrorProducts,
  selectOneErrorProduct,
  selectErrorMessageProduct,
} from "../features/products/productsSlice";
import {
  selectErrorUsers,
  selectErrorMessageUsers,
} from "../features/users/usersSlice";
import {
  selectErrorCart,
  selectErrorMessageCart,
} from "../features/cart/cartSlice";
import {
  selectErrorPayment,
  selectErrorMessagePayment,
} from "../features/payment/paymentSlice";
import {
  selectErrorOrders,
  selectErrorMessageOrders,
} from "../features/orders/ordersSlice";

const Alert = forwardRef((props, ref) => (
  <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />
));

const Error = () => {
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isMounted = useRef(false);

  const errorProducts = useSelector(selectAllErrorProducts);
  const errorProduct = useSelector(selectOneErrorProduct);
  const productErrorMessage = useSelector(selectErrorMessageProduct);

  const errorUsers = useSelector(selectErrorUsers);
  const usersErrorMessage = useSelector(selectErrorMessageUsers);

  const errorCart = useSelector(selectErrorCart);
  const cartErrorMessage = useSelector(selectErrorMessageCart);

  const errorPayment = useSelector(selectErrorPayment);
  const paymentErrorMessage = useSelector(selectErrorMessagePayment);

  const errorOrders = useSelector(selectErrorOrders);
  const ordersErrorMessage = useSelector(selectErrorMessageOrders);

  const extractMessage = (error) =>
    error?.error?.message || error?.message || "";

  useEffect(() => {
    if (productErrorMessage) setErrorMessage(extractMessage(productErrorMessage));
  }, [productErrorMessage]);

  useEffect(() => {
    if (usersErrorMessage) setErrorMessage(extractMessage(usersErrorMessage));
  }, [usersErrorMessage]);

  useEffect(() => {
    if (cartErrorMessage) setErrorMessage(extractMessage(cartErrorMessage));
  }, [cartErrorMessage]);

  useEffect(() => {
    if (paymentErrorMessage) setErrorMessage(extractMessage(paymentErrorMessage));
  }, [paymentErrorMessage]);

  useEffect(() => {
    if (ordersErrorMessage) setErrorMessage(extractMessage(ordersErrorMessage));
  }, [ordersErrorMessage]);

  useEffect(() => {
    if (errorProducts || errorProduct) {
      setOpen(true);
    }
  }, [errorProducts, errorProduct]);

  useEffect(() => {
    if (isMounted.current) {
      if (errorUsers || errorCart || errorPayment || errorOrders) {
        setOpen(true);
      }
    } else {
      setTimeout(() => {
        isMounted.current = true;
      }, 1000);
    }
  }, [errorUsers, errorCart, errorPayment, errorOrders]);

  return (
    <Snackbar
      open={open}
      onClose={() => setOpen(false)}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity="error" sx={{ alignItems: "center" }}>
        {errorMessage || "Failed to load the resources"}
      </Alert>
    </Snackbar>
  );
};

export default Error;
