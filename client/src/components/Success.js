import { useState, useEffect, forwardRef, useRef } from "react";
import { useSelector } from "react-redux";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

import {
  selectUserMessage,
  selectUpdateMessage,
  selectRegisteredState,
  selectLoggedInState,
  selectUpdateState,
  selectLoggedOutState,
} from "../features/users/usersSlice";
import { selectCartMessage } from "../features/cart/cartSlice";

const Alert = forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Success = () => {
  const [open, setOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const isMounted = useRef(false);

  const userMessage = useSelector(selectUserMessage);
  const updateMessage = useSelector(selectUpdateMessage);
  const registeredState = useSelector(selectRegisteredState);
  const loggedInState = useSelector(selectLoggedInState);
  const loggedOutState = useSelector(selectLoggedOutState);
  const updateState = useSelector(selectUpdateState);
  const cartMessage = useSelector(selectCartMessage);

  useEffect(() => {
    if (userMessage?.message) {
      setSuccessMessage(userMessage.message);
    }
  }, [userMessage]);

  useEffect(() => {
    if (updateMessage?.message) {
      setSuccessMessage(updateMessage.message);
    }
  }, [updateMessage]);

  useEffect(() => {
    if (cartMessage?.message) {
      setSuccessMessage(cartMessage.message);
    }
  }, [cartMessage]);

  useEffect(() => {
    if (isMounted.current) {
      if (
        registeredState ||
        loggedInState ||
        loggedOutState ||
        updateState ||
        cartMessage?.message
      ) {
        setOpen(true);
      }
    } else {
      setTimeout(() => {
        isMounted.current = true;
      }, 1000);
    }
  }, [
    registeredState,
    loggedInState,
    loggedOutState,
    updateState,
    cartMessage,
  ]);

  return (
    <Snackbar
      open={open}
      onClose={() => setOpen(false)}
      autoHideDuration={6000}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity="success" sx={{ alignItems: "center" }}>
        {successMessage || "Process Successful!"}
      </Alert>
    </Snackbar>
  );
};

export default Success;
