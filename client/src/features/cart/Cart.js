import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import { CardActionArea } from "@mui/material";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  updateCartProduct,
  deleteCartProduct,
  removeProduct,
} from "./cartSlice";
import { selectUser } from "../users/usersSlice";

const Cart = ({ product }) => {
  const [quantity, setQuantity] = useState(product.quantity);
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  useEffect(() => {
    const cart_id = user.user.cart_id;
    const product_id = product.product_id;
    if (quantity !== product.quantity) {
      dispatch(updateCartProduct({ product_id, quantity, cart_id }));
    }
  }, [
    dispatch,
    product.quantity,
    product.product_id,
    quantity,
    user.user.cart_id,
  ]);

  const handleDeleteProduct = () => {
    const cart_id = user.user.cart_id;
    const product_id = product.product_id;
    dispatch(deleteCartProduct({ cart_id, product_id }));
    dispatch(removeProduct(product_id));
  };

  return (
    <Card raised sx={{ display: "flex", height: 160 }}>
      <CardActionArea
        component={Link}
        to={`/product/${product.product_id}`}
        sx={{
          width: { xs: 126, sm: 151 },
          height: 160,
          borderRight: 1,
          borderColor: "divider",
        }}
      >
        <CardMedia
          component="img"
          image={product.img_urls[0]}
          alt={product.name}
          title={product.name}
          sx={{
            width: { xs: 125, sm: 150 },
            height: 160,
          }}
        />
      </CardActionArea>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          p: 1,
          width: "100%",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography
              gutterBottom
              variant="h5"
              component="h5"
              sx={{
                fontFamily: "Montserrat",
                fontSize: { xs: "1rem", sm: "1.2rem", md: "1.4rem" },
                fontWeight: "bold",
              }}
            >
              {product.name}
            </Typography>
            <Typography
              variant="h5"
              component="h5"
              sx={{
                fontFamily: "Quicksand",
                fontSize: { xs: "0.85rem", sm: "1rem", md: "1.25rem" },
                color: "gray",
              }}
            >
              {product.color}
            </Typography>
          </Box>
          <IconButton
            onClick={handleDeleteProduct}
            color="error"
            sx={{ p: 0.5, alignSelf: "flex-start" }}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <CardActions sx={{ p: 0 }}>
            <FormControl sx={{ mt: 1.5, minWidth: { xs: 75, sm: 100 } }} size="small">
              <InputLabel id="quantity-label">Quantity</InputLabel>
              <Select
                value={quantity}
                labelId="quantity-label"
                id="quantity"
                label="Quantity"
                onChange={(e) => setQuantity(e.target.value)}
                required
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((number) => (
                  <MenuItem key={number} value={number}>
                    {number}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardActions>
          <Typography
            variant="h5"
            component="p"
            sx={{
              mt: 0.75,
              fontWeight: "bold",
              fontFamily: "Quicksand",
              fontSize: { xs: "1rem", sm: "1.2rem", md: "1.4rem" },
              alignSelf: "flex-end",
            }}
          >
            ${product.price}
          </Typography>
        </Box>
      </Box>
    </Card>
  );
};

export default Cart;
