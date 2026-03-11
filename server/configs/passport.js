const LocalStrategy = require("passport-local").Strategy;
const db = require("../db/index");
const bcrypt = require("bcrypt");

const { findUserByEmail, findUserById } = require("../db/authQuery");
const { selectCartByUserId } = require("../db/cartsQuery");

const initialize = (passport) => {
  const authenticateUser = async (email, password, done) => {
    try {
      
      const findUser = await db.query(findUserByEmail, [email]);
      const user = findUser.rows[0];

      if (!user) {
        return done(null, false, { message: "User Not Found!" });
      }

      
      const matched = await bcrypt.compare(password, user.password);

      if (!matched) {
        return done(null, false, { message: "Password Incorrect!" });
      } else {
        return done(null, user);
      }
    } catch (err) {
      return done(err);
    }
  };

  passport.use(
    new LocalStrategy(
      { usernameField: "email", passwordField: "password" },
      authenticateUser
    )
  );

  
  passport.serializeUser(async (user, done) => {
    
    const cart = await db.query(selectCartByUserId, [user.user_id]);
    const cart_id = cart.rows[0].cart_id;
    user.cart_id = cart_id;

    done(null, user.user_id);
  });

  
  passport.deserializeUser(async (id, done) => {
    try {
      
      const findUser = await db.query(findUserById, [id]);
      const user = findUser.rows[0];

      if (!user) {
        return done(null, false);
      } else {
        
        const cart = await db.query(selectCartByUserId, [user.user_id]);
        const cart_id = cart.rows[0].cart_id;
        user.cart_id = cart_id;

        return done(null, user);
      }
    } catch (err) {
      return done(err);
    }
  });
};

module.exports = initialize;
