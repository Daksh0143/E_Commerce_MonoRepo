const Joi = require("joi");

const addToCartValidation = Joi.object({
  items: Joi.array().items(
    Joi.object({
      productId: Joi.string().required().length(24),
      quantity: Joi.number().integer().min(1).required(),
    })
  ).required().min(1),
});

const updateCartItemValidation = Joi.object({
  productId: Joi.string().required().length(24),
  quantity: Joi.number().integer().min(1).required(),
});

module.exports = {
  addToCartValidation,
  updateCartItemValidation,
};
