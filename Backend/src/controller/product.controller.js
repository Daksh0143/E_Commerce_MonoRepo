const productService = require("../service/product.service");
const { addProductValidation, updateProductValidation } = require("../validations/product.validation");
const { successResponse, errorResponse } = require("../utils/response");

const createProduct = async (req, res) => {
  try {
    const { error, value } = addProductValidation.validate(req.body);
    if (error) return errorResponse(res, 400, "Validation error", error.details.map(e => e.message));

    const result = await productService.createProduct(value);
    if (!result.success) return errorResponse(res, 400, result.message);

    return successResponse(res, 201, result.message, result.data);
  } catch (error) {
    return errorResponse(res, 500, "Internal server error");
  }
};

const getProducts = async (req, res) => {
  const result = await productService.getProducts();
  if (!result.success) return errorResponse(res, 400, result.message);
  return successResponse(res, 200, "Products fetched", result.data);
};

const getProductById = async (req, res) => {
  const result = await productService.getProductById(req.params.id);
  if (!result.success) return errorResponse(res, 404, result.message);
  return successResponse(res, 200, "Product fetched", result.data);
};

const updateProduct = async (req, res) => {
  try {
    const { error, value } = updateProductValidation.validate(req.body);
    if (error) return errorResponse(res, 400, "Validation error", error.details.map(e => e.message));

    const result = await productService.updateProduct(req.params.id, value);
    if (!result.success) return errorResponse(res, 404, result.message);

    return successResponse(res, 200, result.message, result.data);
  } catch (error) {
    return errorResponse(res, 500, "Internal server error");
  }
};

const deleteProduct = async (req, res) => {
  const result = await productService.deleteProduct(req.params.id);
  if (!result.success) return errorResponse(res, 404, result.message);
  return successResponse(res, 200, result.message);
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
