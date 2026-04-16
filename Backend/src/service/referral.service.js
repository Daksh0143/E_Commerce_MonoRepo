const User = require("../models/auth.models");
const Referral = require("../models/referral.models");
const Commission = require("../models/commission.models");
const crypto = require("crypto");
const { emitEvent } = require("../utils/socket");

const generateReferralCode = () => {
  return crypto.randomBytes(4).toString("hex").toUpperCase();
};

const recordReferral = async (referredUserId, referralCode) => {
  try {
    const referrer = await User.findOne({ referralCode });
    if (!referrer) return { success: false, message: "Invalid referral code" };

    await User.findByIdAndUpdate(referredUserId, { referredBy: referrer._id });

    const referral = new Referral({
      referrer: referrer._id,
      referredUser: referredUserId,
    });
    await referral.save();

    return { success: true, message: "Referral recorded" };
  } catch (error) {
    console.error("Record Referral Error:", error);
    return { success: false, message: error.message };
  }
};

const calculateCommission = async (order) => {
  try {
    const user = await User.findById(order.user);
    if (!user || !user.referredBy) return;

    const commissionAmount = order.totalAmount * 0.10;

    const commission = new Commission({
      user: user.referredBy,
      order: order._id,
      amount: commissionAmount,
    });

    await commission.save();

    await Referral.findOneAndUpdate(
      { referrer: user.referredBy, referredUser: user._id },
      { status: "ordered" }
    );

    emitEvent("commission:earned", {
      referrerId: user.referredBy,
      amount: commissionAmount,
      fromUser: user.name,
    });

    return { success: true, amount: commissionAmount };
  } catch (error) {
    console.error("Calculate Commission Error:", error);
  }
};

const getReferralStats = async (userId) => {
  try {
    const referrals = await Referral.find({ referrer: userId }).populate("referredUser", "name email createdAt");
    const commissions = await Commission.find({ user: userId }).populate("order", "totalAmount createdAt");

    const totalEarnings = commissions.reduce((sum, c) => sum + c.amount, 0);

    return {
      success: true,
      data: {
        referralCount: referrals.length,
        totalEarnings,
        referrals,
        commissions,
      },
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const updateCommissionStatus = async (commissionId, status) => {
  try {
    const commission = await Commission.findById(commissionId);
    if (!commission) return { success: false, message: "Commission not found" };

    commission.status = status;
    await commission.save();

    emitEvent("commission:status_update", {
      commissionId: commission._id,
      userId: commission.user,
      status: status,
    });

    return { success: true, message: `Commission status updated to ${status}`, data: commission };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

module.exports = {
  generateReferralCode,
  recordReferral,
  calculateCommission,
  getReferralStats,
  updateCommissionStatus,
};
