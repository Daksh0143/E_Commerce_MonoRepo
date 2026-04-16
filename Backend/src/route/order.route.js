const express = require("express");
const { createOrder, getMyOrders, updatePaymentStatus } = require("../controller/order.controller");
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const router = express.Router();

router.post("/checkout", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getMyOrders);
router.patch("/payment-status/:id", authMiddleware, adminMiddleware, updatePaymentStatus);

module.exports = router;
