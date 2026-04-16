const express = require("express");
const { createProduct, getProducts, getProductById, updateProduct, deleteProduct } = require("../controller/product.controller");
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", authMiddleware, adminMiddleware, createProduct);
router.patch("/:id", authMiddleware, adminMiddleware, updateProduct);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;
