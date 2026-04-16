const Order = require("../models/order.models");
const Cart = require("../models/cart.models");
const Product = require("../models/product.models");
const referralService = require("./referral.service");
const { emitEvent } = require("../utils/socket");

const createOrder = async (userId, shippingAddress) => {
  try {
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return { success: false, message: "Cart is empty" };
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of cart.items) {
      if (!item.product) {
        return { success: false, message: "One or more products in cart no longer exist" };
      }
      if (item.product.stock < item.quantity) {
        return { success: false, message: `Insufficient stock for product: ${item.product.name}` };
      }
    }

    for (const item of cart.items) {
      const product = item.product;
      
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: product._id, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { new: true }
      );

      if (!updatedProduct) {
        return { success: false, message: `Stock conflict for product: ${product.name}. Please try again.` };
      }

      totalAmount += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    const order = new Order({
      user: userId,
      items: orderItems,
      totalAmount,
      shippingAddress,
    });

    await order.save();
    await Cart.findOneAndDelete({ user: userId });

    await referralService.calculateCommission(order);

    emitEvent("order:placed", { orderId: order._id, totalAmount: order.totalAmount, user: userId });
    
    orderItems.forEach(item => {
      emitEvent("stock:update", { productId: item.product, quantity: item.quantity });
    });

    return { success: true, message: "Order placed successfully", data: order };
  } catch (error) {
    console.error("Create Order Error:", error);
    return { success: false, message: error.message };
  }
};

const getOrdersByUser = async (userId) => {
  try {
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    return { success: true, data: orders };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const updatePaymentStatus = async (orderId, paymentStatus) => {
  try {
    const order = await Order.findById(orderId);
    if (!order) return { success: false, message: "Order not found" };

    order.paymentStatus = paymentStatus;
    if (paymentStatus === "success") {
      order.status = "paid";
    } else if (paymentStatus === "failed") {
      order.status = "cancelled";
    }

    await order.save();
    return { success: true, message: "Payment status updated", data: order };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

module.exports = {
  createOrder,
  getOrdersByUser,
  updatePaymentStatus,
};
