const User = require("../models/auth.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateReferralCode, recordReferral } = require("./referral.service");
const { emitEvent } = require("../utils/socket");

const registerUser = async (userData) => {
  try {
    const { name, email, password, role } = userData;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        success: false,
        message: "User with this email already exists",
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const referralCode = generateReferralCode();

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      referralCode,
    });

    await newUser.save();

    if (userData.referralCode) {
      await recordReferral(newUser._id, userData.referralCode);
    }

    const userResponse = newUser.toObject();
    delete userResponse.password;

    return {
      success: true,
      message: "User registered successfully",
      data: userResponse,
    };
  } catch (error) {
    console.error("Service Register Error:", error);
    return {
      success: false,
      message: error.message || "Error in user registration service",
    };
  }
};

const loginUser = async (email, password) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return {
        success: false,
        message: "Invalid credentials",
      };
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "your_secret_key",
      { expiresIn: "1d" }
    );

    const userResponse = user.toObject();
    delete userResponse.password;

    emitEvent("user:login", { userId: user._id, name: user.name, time: new Date() });

    return {
      success: true,
      message: "Login successful",
      data: { user: userResponse, token },
    };
  } catch (error) {
    console.error("Service Login Error:", error);
    return {
      success: false,
      message: error.message || "Error in login service",
    };
  }
};

module.exports = {
  registerUser,
  loginUser,
};
