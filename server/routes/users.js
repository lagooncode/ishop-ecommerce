const express = require("express");
const usersRouter = express.Router();

const {
  getUsers,
  getUser,
  updateUserCredentials,
  updateUserAddress,
  deleteUser,
} = require("../controllers/usersController");

const {
  checkNotAuthenticated,
  checkAdmin,
  checkOwnerOrAdmin,
} = require("../middlewares/authMiddleware");

const {
  validateCredentialsUpdate,
  validateAddressUpdate,
} = require("../middlewares/validator");

usersRouter.get("/", checkNotAuthenticated, checkAdmin, getUsers);

usersRouter.get("/:user_id", checkNotAuthenticated, checkOwnerOrAdmin, getUser);

usersRouter.put(
  "/credentials/:user_id",
  checkNotAuthenticated,
  checkOwnerOrAdmin,
  validateCredentialsUpdate,
  updateUserCredentials
);

usersRouter.put(
  "/address/:user_id",
  checkNotAuthenticated,
  checkOwnerOrAdmin,
  validateAddressUpdate,
  updateUserAddress
);

usersRouter.delete(
  "/:user_id",
  checkNotAuthenticated,
  checkOwnerOrAdmin,
  deleteUser
);

module.exports = usersRouter;
