const db = require("../db/index");

const {
  selectOrders,
  selectOrdersByUserId,
  selectOrdersByOrderId,
} = require("../db/ordersQuery");
const { selectUserById } = require("../db/usersQuery");
const { selectOrderProductsByOrderId } = require("../db/ordersProductsQuery");
const { invalidIdError } = require("../helpers/errorHandlers");


const getOrders = async (req, res, next) => {
  try {
    
    const orders = await db.query(selectOrders);
    if (!orders.rows.length) {
      res.status(200).json({ message: "Order Record Is Empty" });
    } else {
      res.status(200).json(orders.rows);
    }
  } catch (err) {
    next(err);
  }
};


const getOrdersByUserId = async (req, res, next) => {
  const user_id = req.params.user_id;

  try {
    
    const user = await db.query(selectUserById, [user_id]);
    if (!user.rows.length) {
      invalidIdError(next);
    } else {
      
      const orders = await db.query(selectOrdersByUserId, [user_id]);
      if (!orders.rows.length) {
        res.status(200).json({ message: "Order Record Is Empty" });
      } else {
        res.status(200).json(orders.rows);
      }
    }
  } catch (err) {
    
    if (err.code == "22P02" && err.routine == "string_to_uuid") {
      invalidIdError(next);
    } else {
      next(err);
    }
  }
};


const getOrderProducts = async (req, res, next) => {
  const order_id = req.params.order_id;

  try {
    const products = await db.query(selectOrderProductsByOrderId, [order_id]);
    res.status(200).json(products.rows);
  } catch (err) {
    next(err);
  }
};


const getOrderProductsAsAdmin = async (req, res, next) => {
  const order_id = req.params.order_id;

  try {
    
    const orders = await db.query(selectOrdersByOrderId, [order_id]);
    if (!orders.rows.length) {
      invalidIdError(next);
    } else {
      const products = await db.query(selectOrderProductsByOrderId, [order_id]);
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

module.exports = {
  getOrders,
  getOrdersByUserId,
  getOrderProducts,
  getOrderProductsAsAdmin,
};
