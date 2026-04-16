const orderService = require("../service/order.service");
const { createOrderValidation, updatePaymentStatusValidation } = require("../validations/order.validation");
const { successResponse, errorResponse } = require("../utils/response");

const createOrder = async (req, res) => {
  try {
    const { error, value } = createOrderValidation.validate(req.body);
    if (error) return errorResponse(res, 400, "Validation error", error.details.map(e => e.message));

    const result = await orderService.createOrder(req.user.id, value.shippingAddress);
    if (!result.success) return errorResponse(res, 400, result.message);

    return successResponse(res, 201, result.message, result.data);
  } catch (error) {
    return errorResponse(res, 500, "Internal server error");
  }
};

const getMyOrders = async (req, res) => {
  const result = await orderService.getOrdersByUser(req.user.id);
  if (!result.success) return errorResponse(res, 400, result.message);
  return successResponse(res, 200, "Orders fetched", result.data);
};

const updatePaymentStatus = async (req, res) => {
  try {
    const { error, value } = updatePaymentStatusValidation.validate(req.body);
    if (error) return errorResponse(res, 400, "Validation error", error.details.map(e => e.message));

    const result = await orderService.updatePaymentStatus(req.params.id, value.paymentStatus);
    if (!result.success) return errorResponse(res, 404, result.message);

    return successResponse(res, 200, result.message, result.data);
  } catch (error) {
    return errorResponse(res, 500, "Internal server error");
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  updatePaymentStatus,
};
