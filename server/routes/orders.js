const express = require("express");
const ordersRouter = express.Router();

const {
  getOrders,
  getOrdersByUserId,
  getOrderProducts,
  getOrderProductsAsAdmin,
} = require("../controllers/ordersController");

const {
  checkNotAuthenticated,
  checkAdmin,
  checkOwnerOrAdmin,
  checkOrderOwner,
} = require("../middlewares/authMiddleware");

ordersRouter.get("/", checkNotAuthenticated, checkAdmin, getOrders);

ordersRouter.get(
  "/:user_id",
  checkNotAuthenticated,
  checkOwnerOrAdmin,
  getOrdersByUserId
);

ordersRouter.get(
  "/details/:order_id",
  checkNotAuthenticated,
  checkOrderOwner,
  getOrderProducts
);

ordersRouter.get(
  "/review/:order_id",
  checkNotAuthenticated,
  checkAdmin,
  getOrderProductsAsAdmin
);

module.exports = ordersRouter;
