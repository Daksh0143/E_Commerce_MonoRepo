const Cart = require("../models/cart.models");
const Product = require("../models/product.models");

const addToCart = async (userId, items) => {
  try {
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const errors = [];
    for (const item of items) {
      const { productId, quantity } = item;
      const product = await Product.findById(productId);
      
      if (!product) {
        errors.push(`Product not found: ${productId}`);
        continue;
      }

      if (product.stock < quantity) {
        errors.push(`Insufficient stock for ${product.name}. Only ${product.stock} available.`);
        continue;
      }

      const itemIndex = cart.items.findIndex(cartItem => cartItem.product.toString() === productId);
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }
    }

    if (errors.length > 0 && cart.items.length === 0 && !cart._id) {
       return { success: false, message: "Failed to add items to cart", errors };
    }

    await cart.save();
    return { 
      success: true, 
      message: "Cart Created", 
      data: cart,
      errors: errors.length > 0 ? errors : undefined 
    };
  } catch (error) {
    console.error("Add to Cart Error:", error);
    return { success: false, message: error.message };
  }
};

const getCart = async (userId) => {
  try {
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart) return { success: true, data: { items: [] } };
    return { success: true, data: cart };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const removeFromCart = async (userId, productId) => {
  try {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return { success: false, message: "Cart not found" };

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();
    return { success: true, message: "Item removed from cart", data: cart };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const clearCart = async (userId) => {
  try {
    await Cart.findOneAndDelete({ user: userId });
    return { success: true, message: "Cart cleared" };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
  clearCart,
};
