const express = require("express");
const authRouter = express.Router();
const { register, login, logout } = require("../controllers/authController");

const {
  validateRegisteration,
  validateLogin,
} = require("../middlewares/validator");

const {
  checkAuthenticated,
  checkNotAuthenticated,
} = require("../middlewares/authMiddleware");

authRouter.post("/register", validateRegisteration, register);

authRouter.post("/login", validateLogin, login);

authRouter.post("/logout", checkNotAuthenticated, logout);

module.exports = authRouter;
