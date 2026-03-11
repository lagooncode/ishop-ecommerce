const express = require("express");
const productsRouter = express.Router();


const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productsController");


const {
  validateProductCreation,
  validateProductUpdate,
} = require("../middlewares/validator");


const {
  checkNotAuthenticated,
  checkAdmin,
} = require("../middlewares/authMiddleware");


productsRouter.post(
  "/",
  checkNotAuthenticated,
  checkAdmin,
  validateProductCreation,
  createProduct
);


productsRouter.get("/", getProducts);

productsRouter.get("/:product_id", getProduct);

productsRouter.put(
  "/:product_id",
  checkNotAuthenticated,
  checkAdmin,
  validateProductUpdate,
  updateProduct
);

productsRouter.delete(
  "/:product_id",
  checkNotAuthenticated,
  checkAdmin,
  deleteProduct
);

module.exports = productsRouter;
