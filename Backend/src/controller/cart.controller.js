const cartService = require("../service/cart.service");
const { addToCartValidation } = require("../validations/cart.validation");
const { successResponse, errorResponse } = require("../utils/response");

const addToCart = async (req, res) => {
  try {
    const { error, value } = addToCartValidation.validate(req.body);
    if (error) return errorResponse(res, 400, "Validation error", error.details.map(e => e.message));

    const { items } = value;
    const result = await cartService.addToCart(req.user.id, items);

    if (!result.success) return errorResponse(res, 400, result.message, result.errors);

    return successResponse(res, 200, result.message, result.data);
  } catch (error) {
    return errorResponse(res, 500, "Internal server error");
  }
};

const getCart = async (req, res) => {
  const result = await cartService.getCart(req.user.id);
  if (!result.success) return errorResponse(res, 400, result.message);
  return successResponse(res, 200, "Cart fetched", result.data);
};

const removeFromCart = async (req, res) => {
  const result = await cartService.removeFromCart(req.user.id, req.params.productId);
  if (!result.success) return errorResponse(res, 400, result.message);
  return successResponse(res, 200, result.message, result.data);
};

const clearCart = async (req, res) => {
  const result = await cartService.clearCart(req.user.id);
  if (!result.success) return errorResponse(res, 400, result.message);
  return successResponse(res, 200, result.message);
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
  clearCart,
};
