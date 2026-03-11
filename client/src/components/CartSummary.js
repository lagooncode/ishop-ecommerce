import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";

import { selectCartProducts } from "../features/cart/cartSlice";
import Checkout from "./Checkout";

const CartSummary = () => {
 
  const cartProducts = useSelector(selectCartProducts);

  
  const [total, setTotal] = useState(0);

  
  const [open, setOpen] = useState(false);

  
  useEffect(() => {
    if (cartProducts?.length) {
      setTotal(
        cartProducts
          .reduce((total, item) => total + item.price * item.quantity, 0)
          .toFixed(2)
      );
    } else {
      setTotal(0);
    }
  }, [cartProducts]);

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        borderRadius: "1.5em",
        boxShadow: "0 2px 16px #f3f3f3",
        border: "1px solid #eee",
        minWidth: 270,
      }}
    >
      <CardContent>
        <Typography
          align="center"
          variant="h5"
          sx={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            color: "#333",
            letterSpacing: ".03em",
            borderBottom: "1px solid #eee",
            pb: 1,
            mb: 2,
          }}
        >
          Summary
        </Typography>
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              color: "#555",
            }}
          >
            Subtotal
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              color: "#555",
            }}
          >
            ${total}
          </Typography>
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          borderBottom="1px solid #eee"
          pb={1}
          mb={1}
        >
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              color: "#777",
            }}
          >
            Shipping
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              color: "#777",
            }}
          >
            Free
          </Typography>
        </Box>
        <Box display="flex" justifyContent="space-between" mt={2}>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              color: "#111",
            }}
          >
            Total
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              color: "#111",
            }}
          >
            ${total}
          </Typography>
        </Box>
      </CardContent>
      <CardActions>
        <Button
          disabled={!cartProducts?.length}
          onClick={() => setOpen(true)}
          variant="contained"
          fullWidth
          color="success"
          sx={{
            borderRadius: "1em",
            boxShadow: "none",
            textTransform: "none",
            fontWeight: 500,
            letterSpacing: ".01em",
            fontFamily: "Inter, sans-serif",
            py: 1.2,
            fontSize: "1.1rem",
          }}
        >
          Proceed to Checkout
        </Button>
      </CardActions>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <Checkout />
        <DialogActions>
          <Button onClick={() => setOpen(false)} sx={{ marginTop: "1em" }}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default CartSummary;
