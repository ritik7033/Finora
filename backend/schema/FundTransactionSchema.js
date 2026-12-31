const { Schema } = require("mongoose");

const FundTransactionSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
  },
  mode: {
    type: String,
    enum: ["Add", "Withdraw"],
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    validate: (value) => Number.isFinite(value) && value > 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = FundTransactionSchema;