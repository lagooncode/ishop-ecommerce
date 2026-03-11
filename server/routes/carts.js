const express = require("express");
const cartsRouter = express.Router();

const {
  getCarts,
  addProductToCart,
  getCartProducts,
  updateCartProduct,
  deleteCartProduct,
  checkoutCart,
} = require("../controllers/cartsController");

const {
  validateAddCartProducts,
  validateUpdCartProducts,
} = require("../middlewares/validator");

const {
  checkNotAuthenticated,
  checkAdmin,
  checkOwnerOrAdmin,
  checkCartOwner,
} = require("../middlewares/authMiddleware");



cartsRouter.get("/", checkNotAuthenticated, checkAdmin, getCarts);

cartsRouter.post(
  "/:cart_id",
  checkNotAuthenticated,
  checkCartOwner,
  validateAddCartProducts,
  addProductToCart
);

cartsRouter.get(
  "/:user_id",
  checkNotAuthenticated,
  checkOwnerOrAdmin,
  getCartProducts
);

cartsRouter.put(
  "/:cart_id",
  checkNotAuthenticated,
  checkCartOwner,
  validateUpdCartProducts,
  updateCartProduct
);

cartsRouter.delete(
  "/:cart_id/products/:product_id",
  checkNotAuthenticated,
  checkCartOwner,
  deleteCartProduct
);

cartsRouter.post(
  "/:cart_id/checkout",
  checkNotAuthenticated,
  checkCartOwner,
  checkoutCart
);

module.exports = cartsRouter;
