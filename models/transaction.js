const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
  sender_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  receiver_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  amount: { type: Number, required: true },
  transaction_type: {
    type: String,
    enum: ["TRANSFER", "DEPOSIT", "WITHDRAWAL"],
    required: true
  },
  status: {
    type: String,
    enum: ["PENDING", "COMPLETED", "FAILED"],
    default: "PENDING"
  },
  created_at: { type: Date, default: Date.now },
  completed_at: { type: Date }
});

module.exports = mongoose.model("Transaction", TransactionSchema);
