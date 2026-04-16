const express = require("express");
const { getMyReferralStats, updateCommissionStatus } = require("../controller/referral.controller");
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const router = express.Router();

router.get("/stats", authMiddleware, getMyReferralStats);
router.patch("/status/:commissionId", authMiddleware, adminMiddleware, updateCommissionStatus);

module.exports = router;
