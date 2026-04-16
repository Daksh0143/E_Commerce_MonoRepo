const express = require("express");
const { addToCart, getCart, removeFromCart, clearCart } = require("../controller/cart.controller");
const { authMiddleware } = require("../middleware/auth.middleware");
const router = express.Router();

router.post("/", authMiddleware, addToCart);
router.get("/", authMiddleware, getCart);
router.delete("/:productId", authMiddleware, removeFromCart);
router.delete("/", authMiddleware, clearCart);

module.exports = router;
