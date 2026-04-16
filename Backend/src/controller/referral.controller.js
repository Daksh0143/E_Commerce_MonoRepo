const referralService = require("../service/referral.service");
const { successResponse, errorResponse } = require("../utils/response");

const getMyReferralStats = async (req, res) => {
  try {
    const result = await referralService.getReferralStats(req.user.id);
    if (!result.success) return errorResponse(res, 400, result.message);

    return successResponse(res, 200, "Referral stats fetched", result.data);
  } catch (error) {
    console.error("Controller Referral Stats Error:", error);
    return errorResponse(res, 500, "Internal server error");
  }
};

const updateCommissionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["accepted", "rejected", "paid"].includes(status)) {
      return errorResponse(res, 400, "Invalid status");
    }

    const result = await referralService.updateCommissionStatus(req.params.commissionId, status);
    if (!result.success) return errorResponse(res, 400, result.message);

    return successResponse(res, 200, result.message, result.data);
  } catch (error) {
    return errorResponse(res, 500, "Internal server error");
  }
};

module.exports = {
  getMyReferralStats,
  updateCommissionStatus,
};
