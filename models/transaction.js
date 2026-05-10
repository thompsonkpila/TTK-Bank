const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  senderAccount: String,
  receiverAccount: String,
  amount: Number,
  type: {
    type: String,
    enum: ["intra", "inter"]
  },
  status: {
    type: String,
    enum: ["pending", "success", "failed"],
    default: "pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);