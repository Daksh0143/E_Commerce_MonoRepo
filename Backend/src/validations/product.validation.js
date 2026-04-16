const Joi = require("joi");

const addProductValidation = Joi.object({
  name: Joi.string().required().trim(),
  price: Joi.number().positive().required(),
  description: Joi.string().allow(""),
  stock: Joi.number().integer().min(0).required(),
  category: Joi.string().required(),
});

const updateProductValidation = Joi.object({
  name: Joi.string().trim(),
  price: Joi.number().positive(),
  description: Joi.string().allow(""),
  stock: Joi.number().integer().min(0),
  category: Joi.string(),
}).min(1);

module.exports = {
  addProductValidation,
  updateProductValidation,
};
