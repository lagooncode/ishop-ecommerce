import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  CardMedia,
  CardActions,
  Box,
  Grid,
  Paper,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Typography,
  Tooltip
} from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import Carousel from "react-material-ui-carousel";
import CropFreeIcon from "@mui/icons-material/CropFree";
import MemoryIcon from "@mui/icons-material/Memory";
import CameraIcon from "@mui/icons-material/Camera";
import BatteryCharging90Icon from "@mui/icons-material/BatteryCharging90";

import {
  selectOneProduct,
  selectOneLoadingProduct,
  selectOneErrorProduct,
  getProduct
} from "../features/products/productsSlice";
import {
  selectUser,
  selectLoggedInState
} from "../features/users/usersSlice";
import {
  addProductToCart,
  selectLoadingCart
} from "../features/cart/cartSlice";
import ProductDetailsSkeleton from "../components/ProductDetailsSkeleton";

const ProductDetails = () => {
  const [colorSelect, setColorSelect] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [disabled, setDisabled] = useState(true);

  const product = useSelector(selectOneProduct);
  const loadingProduct = useSelector(selectOneLoadingProduct);
  const errorProduct = useSelector(selectOneErrorProduct);
  const user = useSelector(selectUser);
  const loggedInState = useSelector(selectLoggedInState);
  const loadingCart = useSelector(selectLoadingCart);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { product_id } = useParams();

  useEffect(() => {
    dispatch(getProduct(product_id));
  }, [dispatch, product_id]);

  useEffect(() => {
    setDisabled(!colorSelect);
  }, [colorSelect]);

  const handleAddToCart = () => {
    if (!loggedInState) return navigate("/auth/login");

    dispatch(
      addProductToCart({
        product_id,
        quantity,
        color: colorSelect,
        cart_id: user?.user?.cart_id
      })
    );
  };

  if (loadingProduct || errorProduct) return <ProductDetailsSkeleton />;

  return (
    <Box marginTop={{ xs: "6em", sm: "7em" }}>
      {Array.isArray(product.img_urls) && product.img_urls.length ? (
        <Container maxWidth="lg">
          <Card
            sx={{
              margin: "0 auto",
              padding: { xs: "0.7em", sm: "2em" },
              background: "#fff",
              borderRadius: "1.5em",
              boxShadow: "0 2px 16px #f3f3f3",
              border: "1px solid #eee"
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={5}>
                <Carousel autoPlay={false} navButtonsAlwaysVisible>
                  {product.img_urls.map((image, index) => (
                    <CardMedia
                      key={index}
                      component="img"
                      image={image}
                      alt={product.name}
                      sx={{
                        borderRadius: 3,
                        maxHeight: { xs: "auto", md: "430px" },
                        objectFit: "contain",
                        background: "#fafafa",
                        p: 2
                      }}
                    />
                  ))}
                </Carousel>
              </Grid>

              <Grid
                item
                xs={12}
                md={2}
                order={{ xs: 3, md: 2 }}
                sx={{
                  display: { sm: "none", md: "flex" },
                  mt: { xs: "1em", md: 0 },
                  justifyContent: "center"
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: { xs: "center", md: "flex-start" },
                    flexWrap: "wrap",
                    flexDirection: { xs: "row", md: "column" },
                    gap: 1
                  }}
                >
                  {[
                    {
                      title: "Size & Resolution",
                      icon: <CropFreeIcon sx={{ mr: 1, color: "#5c5c5c" }} />,
                      label: product.specs?.display?.[0]?.size || "N/A",
                      sub: `${product.specs?.display?.[0]?.resolution || "N/A"} px`
                    },
                    {
                      title: "RAM & Chipset",
                      icon: <MemoryIcon sx={{ mr: 1, color: "#5c5c5c" }} />,
                      label: product.specs?.hardware?.[0]?.ram || "N/A",
                      sub: product.specs?.hardware?.[0]?.chipset || "N/A"
                    },
                    {
                      title: "Photo & Video",
                      icon: <CameraIcon sx={{ mr: 1, color: "#5c5c5c" }} />,
                      label: product.specs?.camera?.[0]?.photo || "N/A",
                      sub: product.specs?.camera?.[0]?.video || "N/A"
                    },
                    {
                      title: "Battery",
                      icon: <BatteryCharging90Icon sx={{ mr: 1, color: "#5c5c5c" }} />,
                      label: product.specs?.battery || "N/A"
                    }
                  ].map(({ title, icon, label, sub }, idx) => (
                    <Tooltip key={idx} title={title} enterTouchDelay={0}>
                      <Paper
                        elevation={0}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          background: "#f7f7f7",
                          borderRadius: "1em",
                          px: 1,
                          width: { xs: 140, md: 130 },
                          height: 50
                        }}
                      >
                        {icon}
                        <Box>
                          <Typography variant="body1" fontWeight={600}>{label}</Typography>
                          {sub && (
                            <Typography variant="subtitle2" sx={{ fontSize: "0.75rem", color: "#aaa" }}>{sub}</Typography>
                          )}
                        </Box>
                      </Paper>
                    </Tooltip>
                  ))}
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={5} order={{ xs: 2, md: 3 }}>
                <Box ml={{ xs: 0, sm: "1em" }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    sx={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: { xs: "1.5rem", md: "1.7rem" },
                      fontWeight: 700,
                      color: "#232323",
                      mb: 1
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Typography
                    gutterBottom
                    variant="h5"
                    sx={{
                      fontWeight: "bold",
                      fontFamily: "Inter, sans-serif",
                      fontSize: { xs: "1.25rem", md: "1.5rem" },
                      color: "#2a2a2a"
                    }}
                  >
                    ${product.price}
                  </Typography>

                  <CardActions sx={{ pl: 0, mt: 1 }}>
                    <FormControl sx={{ minWidth: 120 }} size="small">
                      <InputLabel id="color-label">Color</InputLabel>
                      <Select
                        value={colorSelect}
                        labelId="color-label"
                        id="color"
                        label="Color"
                        onChange={(e) => setColorSelect(e.target.value)}
                        required
                      >
                        {Array.isArray(product.specs?.colors) && product.specs.colors.length ? (
                          product.specs.colors.map((color, index) => (
                            <MenuItem key={index} value={color}>{color}</MenuItem>
                          ))
                        ) : (
                          <MenuItem value="">Sin colores</MenuItem>
                        )}
                      </Select>
                    </FormControl>

                    <FormControl sx={{ minWidth: 100, ml: 1 }} size="small">
                      <InputLabel id="quantity-label">Quantity</InputLabel>
                      <Select
                        value={quantity}
                        labelId="quantity-label"
                        id="quantity"
                        label="quantity"
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                      >
                        {[...Array(10)].map((_, i) => (
                          <MenuItem key={i} value={i + 1}>{i + 1}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </CardActions>

                  <CardActions sx={{ justifyContent: "flex-end", pr: 0 }}>
                    <LoadingButton
                      disabled={disabled}
                      loading={loadingCart}
                      onClick={handleAddToCart}
                      size="medium"
                      variant="contained"
                      color="success"
                      sx={{
                        borderRadius: "1em",
                        boxShadow: "none",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 500,
                        fontSize: "1rem",
                        textTransform: "none",
                        py: 1.2,
                        px: 4,
                        mt: 1
                      }}
                    >
                      Add to Cart
                    </LoadingButton>
                  </CardActions>

                  <Box display={{ xs: "none", md: "block" }} mt={3}>
                    <Typography variant="body1" sx={{ color: "#444", fontSize: "1.07rem" }}>
                      {product.description || "Sin descripción"}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid
                item
                xs={12}
                sm={12}
                order={{ xs: 4 }}
                sx={{ display: { md: "none" }, mt: "1em" }}
              >
                <Box>
                  <Typography variant="body1" sx={{ color: "#444" }}>
                    {product.description || "Sin descripción"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Card>
        </Container>
      ) : (
        <Box sx={{ textAlign: "center", margin: "2em", fontSize: "1.5em" }}>
          Sin imágenes disponibles para este producto.
        </Box>
      )}
    </Box>
  );
};

export default ProductDetails;
