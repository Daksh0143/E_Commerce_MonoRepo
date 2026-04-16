const mongoose = require("mongoose");

const commissionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  amount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ["pending", "accepted", "rejected", "paid"], 
    default: "pending" 
  },
}, { timestamps: true });

const Commission = mongoose.model("Commission", commissionSchema);

module.exports = Commission;
