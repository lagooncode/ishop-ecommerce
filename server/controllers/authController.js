const db = require("../db/index");
const bcrypt = require("bcrypt");
const passport = require("passport");

const { createUser } = require("../db/authQuery");
const { insertCart } = require("../db/cartsQuery");

const { uniqueViolationError } = require("../helpers/errorHandlers");

const register = async (req, res, next) => {
  const { first_name, last_name, email, password } = req.body;

  try {
    // Hash
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await db.query(createUser, [
      first_name,
      last_name,
      email,
      hashedPassword,
      false, // ensure admin is false
    ]);

    await db.query(insertCart, [newUser.rows[0].user_id]);

    res.status(201).json({ message: "User Created Successfully" });
  } catch (err) {
    if (err.code == "23505") {
      uniqueViolationError(next);
    } else {
      next(err);
    }
  }
};

const login = (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json(info);
    }

    req.login(user, (err) => {
      if (err) {
        return next(err);
      } else {
        return res.status(200).json({
          message: "Login Successful",
          user: {
            user_id: req.user.user_id,
            cart_id: req.user.cart_id,
            email: req.user.email,
          },
        });
      }
    });
  })(req, res, next);
};

const logout = (req, res, next) => {
  req.logout();

  req.session.destroy((err) => {
    if (err) {
      next(err);
    } else {
      res.clearCookie("pg.sessionId");
      res.status(200).json({ message: "Logout Successful" });
    }
  });
};

module.exports = { register, login, logout };
