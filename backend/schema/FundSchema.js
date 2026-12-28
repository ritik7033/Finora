const { Schema } = require("mongoose")

const FundSchema = new Schema({
  userId: Schema.Types.ObjectId,
  Amount: {
    type: Number,
    require: true,
    default: 10000
  }
});

module.exports = FundSchema