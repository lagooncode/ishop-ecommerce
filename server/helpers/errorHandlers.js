const uniqueViolationError = (next) => {
  const error = new Error("Email Already Exists!");
  error.status = 400;
  next(error);
};

const duplicateProductError = (next) => {
  const error = new Error("Product Is Already in Cart!");
  error.status = 400;
  next(error);
};


const invalidIdError = (next) => {
  const error = new Error("Invalid ID!");
  error.status = 404;
  next(error);
};

const invalidCartProductIdError = (next) => {
  const error = new Error("Invalid Product ID!");
  error.status = 404;
  next(error);
};


const unavailableProductError = (next) => {
  const error = new Error("Product Not Avaialable in Cart!");
  error.status = 404;
  next(error);
};


const missingAddressError = (next) => {
  const error = new Error("Shipping Address Has Not Been Provided!");
  error.status = 400;
  next(error);
};

module.exports = {
  uniqueViolationError,
  duplicateProductError,
  invalidIdError,
  invalidCartProductIdError,
  unavailableProductError,
  missingAddressError,
};
