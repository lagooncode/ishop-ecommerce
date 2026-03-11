const db = require("../db/index");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);


const { selectCartProducts } = require("../db/cartsProductsQuery");
const { checkAddress } = require("../db/usersQuery");
const { missingAddressError } = require("../helpers/errorHandlers");
const payment = async (req, res, next) => {
  const user_id = req.user.user_id;
  const email = req.user.email;

  try {
    
    const cart = await db.query(selectCartProducts, [user_id]);
    if (!cart.rows.length) {
      res.status(200).json({ message: "Cart Is Empty" });
    } else {
      
      const total_price = cart.rows
        .reduce((acc, item) => {
          return acc + parseFloat(item.price) * item.quantity;
        }, 0)
        .toFixed(2);

      
      const address = await db.query(checkAddress, [user_id]);
      if (!address.rows.length) {
        missingAddressError(next);
      } else {
        
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(total_price * 100),
          currency: "usd",
          receipt_email: email,
          automatic_payment_methods: {
            enabled: true,
          },
        });

        res.status(201).json({ clientSecret: paymentIntent.client_secret });
      }
    }
  } catch (err) {
    next(err);
  }
};

module.exports = payment;
