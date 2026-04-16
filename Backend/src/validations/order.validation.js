const Joi = require("joi");

const createOrderValidation = Joi.object({
  shippingAddress: Joi.object({
    address: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
  }).required(),
});

const updatePaymentStatusValidation = Joi.object({
  paymentStatus: Joi.string().valid("pending", "success", "failed").required(),
});

module.exports = {
  createOrderValidation,
  updatePaymentStatusValidation,
};
