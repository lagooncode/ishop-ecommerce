const express = require("express");
const paymentRouter = express.Router();

const payment = require("../controllers/paymentController");

const { checkNotAuthenticated } = require("../middlewares/authMiddleware");

paymentRouter.post("/create-payment-intent", checkNotAuthenticated, payment);

module.exports = paymentRouter;
