const Product = require("../models/product.models");

const createProduct = async (productData) => {
  try {
    const product = new Product(productData);
    await product.save();
    return { success: true, message: "Product created successfully", data: product };
  } catch (error) {
    console.error("Create Product Error:", error);
    return { success: false, message: error.message };
  }
};

const getProducts = async () => {
  try {
    const products = await Product.find();
    return { success: true, data: products };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const getProductById = async (id) => {
  try {
    const product = await Product.findById(id);
    if (!product) return { success: false, message: "Product not found" };
    return { success: true, data: product };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const updateProduct = async (id, updateData) => {
  try {
    const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
    if (!product) return { success: false, message: "Product not found" };
    return { success: true, message: "Product updated", data: product };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const deleteProduct = async (id) => {
  try {
    const product = await Product.findByIdAndDelete(id);
    if (!product) return { success: false, message: "Product not found" };
    return { success: true, message: "Product deleted" };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
