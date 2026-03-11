const db = require("../db/index");

const { selectCarts } = require("../db/cartsQuery");
const {
  insertProductIntoCart,
  selectCartProducts,
  selectProductFromCart,
  updateCartProductsById,
  deleteProductFromCart,
} = require("../db/cartsProductsQuery");
const { selectUserById } = require("../db/usersQuery");
const { insertOrder } = require("../db/ordersQuery");
const { insertProductIntoOrder } = require("../db/ordersProductsQuery");

const {
  duplicateProductError,
  invalidIdError,
  invalidCartProductIdError,
  unavailableProductError,
} = require("../helpers/errorHandlers");

const getCarts = async (req, res, next) => {
  try {
    const carts = await db.query(selectCarts);
    res.status(200).json(carts.rows);
  } catch (err) {
    next(err);
  }
};

const addProductToCart = async (req, res, next) => {
  const cart_id = req.params.cart_id;
  const { product_id, quantity, color } = req.body;

  try {
    await db.query(insertProductIntoCart, [
      cart_id,
      product_id,
      quantity,
      color,
    ]);
    res.status(201).json({ message: "Product Added to Cart" });
  } catch (err) {
    
    if (
      (err.code == "22P02" && err.routine == "string_to_uuid") ||
      err.code == "23503"
    ) {
      invalidCartProductIdError(next);
     
    } else if (err.code == "23505") {
      duplicateProductError(next);
    } else {
      next(err);
    }
  }
};


const getCartProducts = async (req, res, next) => {
  const user_id = req.params.user_id;

  try {
   
    const user = await db.query(selectUserById, [user_id]);
    if (!user.rows.length) {
      return invalidIdError(next);
    }

    const products = await db.query(selectCartProducts, [user_id]);
    if (!products.rows.length) {
      res.status(200).json({ message: "Cart Is Empty" });
    } else {
      res.status(200).json(products.rows);
    }
  } catch (err) {
    
    if (err.code == "22P02" && err.routine == "string_to_uuid") {
      invalidIdError(next);
    } else {
      next(err);
    }
  }
};


const updateCartProduct = async (req, res, next) => {
  const cart_id = req.params.cart_id;
  const { product_id, quantity } = req.body;

  try {
    
    const product = await db.query(selectProductFromCart, [
      cart_id,
      product_id,
    ]);
    if (!product.rows.length) {
      unavailableProductError(next);
    } else {
      await db.query(updateCartProductsById, [quantity, cart_id, product_id]);
      res
        .status(200)
        .json({ message: "Product Quantity Updated Successfully" });
    }
  } catch (err) {
    
    if (err.code == "22P02" && err.routine == "string_to_uuid") {
      invalidCartProductIdError(next);
    } else {
      next(err);
    }
  }
};


const deleteCartProduct = async (req, res, next) => {
  const { cart_id, product_id } = req.params;

  try {
    
    const product = await db.query(selectProductFromCart, [
      cart_id,
      product_id,
    ]);
    if (!product.rows.length) {
      unavailableProductError(next);
    } else {
      await db.query(deleteProductFromCart, [cart_id, product_id]);
      res.status(200).json({ message: "Product Deleted from Cart" });
    }
  } catch (err) {
    
    if (err.code == "22P02" && err.routine == "string_to_uuid") {
      invalidCartProductIdError(next);
    } else {
      next(err);
    }
  }
};


const checkoutCart = async (req, res, next) => {
  const cart_id = req.params.cart_id;
  const user_id = req.user.user_id;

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

      
      const order = await db.query(insertOrder, [
        user_id,
        total_price,
        "Complete",
      ]);
      const order_id = order.rows[0].order_id;

      
      await Promise.all(
        cart.rows.map(async (product) => {
          await db.query(insertProductIntoOrder, [
            order_id,
            product.product_id,
            product.quantity,
            product.color,
          ]);
          
          await db.query(deleteProductFromCart, [cart_id, product.product_id]);
        })
      );

      res.status(201).json({
        message: "Order Submitted Successfully",
        order: {
          order_number: order.rows[0].order_number,
          total_price: order.rows[0].total_price,
          status: order.rows[0].status,
        },
      });
    }
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getCarts,
  addProductToCart,
  getCartProducts,
  updateCartProduct,
  deleteCartProduct,
  checkoutCart,
};
