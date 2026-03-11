
const checkAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    res.status(400).json({ message: "Already Logged In!" });
  } else {
    next();
  }
};


const checkNotAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
  } else {
    res
      .status(401)
      .json({ message: "Not Authorized to View or Edit the Content!" });
  }
};


const checkAdmin = (req, res, next) => {
  if (req.user.admin) {
    next();
  } else {
    res
      .status(401)
      .json({ message: "Not Authorized to View or Edit the Content!" });
  }
};


const checkOwnerOrAdmin = (req, res, next) => {
  if (req.user.user_id === req.params.user_id || req.user.admin) {
    next();
  } else {
    res
      .status(401)
      .json({ message: "Not Authorized to View or Edit the Content!" });
  }
};


const checkCartOwner = (req, res, next) => {
  if (req.user.cart_id === req.params.cart_id) {
    next();
  } else {
    res
      .status(401)
      .json({ message: "Not Authorized to View or Edit the Content!" });
  }
};


const db = require("../db/index");
const { checkOrderOwnerById } = require("../db/ordersQuery");

const checkOrderOwner = async (req, res, next) => {
  const order_id = req.params.order_id;
  const user_id = req.user.user_id;

  try {
    const owner = await db.query(checkOrderOwnerById, [order_id, user_id]);
    if (!owner.rows.length) {
      res
        .status(401)
        .json({ message: "Not Authorized to View or Edit the Content!" });
    } else {
      next();
    }
  } catch (err) {
    
    if (err.code == "22P02" && err.routine == "string_to_uuid") {
      res
        .status(401)
        .json({ message: "Not Authorized to View or Edit the Content!" });
    } else {
      next(err);
    }
  }
};

module.exports = {
  checkAuthenticated,
  checkNotAuthenticated,
  checkAdmin,
  checkOwnerOrAdmin,
  checkCartOwner,
  checkOrderOwner,
};
