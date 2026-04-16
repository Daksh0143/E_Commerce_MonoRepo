const authService = require("../service/auth.service");
const { registerValidation, loginValidation } = require("../validations/auth.validation");
const { successResponse, errorResponse } = require("../utils/response");

const register = async (req, res) => {
  try {
    const { error, value } = registerValidation.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errorDetails = error.details.map((err) => err.message);
      return errorResponse(res, 400, "Validation error", errorDetails);
    }

    const result = await authService.registerUser(value);

    if (!result.success) {
      const statusCode = result.message === "User with this email already exists" ? 409 : 400;
      return errorResponse(res, statusCode, result.message);
    }

    return successResponse(res, 201, result.message, result.data);
  } catch (error) {
    console.error("Controller Register Error:", error);
    return errorResponse(res, 500, "Internal server error");
  }
};

const login = async (req, res) => {
  try {
    const { error, value } = loginValidation.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errorDetails = error.details.map((err) => err.message);
      return errorResponse(res, 400, "Validation error", errorDetails);
    }

    const { email, password } = value;
    const result = await authService.loginUser(email, password);

    if (!result.success) {
      const statusCode = result.message === "Invalid credentials" ? 401 : 400;
      return errorResponse(res, statusCode, result.message);
    }

    return successResponse(res, 200, result.message, result.data);
  } catch (error) {
    console.error("Controller Login Error:", error);
    return errorResponse(res, 500, "Internal server error");
  }
};

module.exports = {
  register,
  login,
};