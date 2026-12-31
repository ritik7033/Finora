const { Schema } = require("mongoose")

const FundSchema = new Schema({
  userId: Schema.Types.ObjectId,
  Amount: {
    type: Number,
      required: true,
    require: true,
  },
  opening_balance:{
    type:Number,
    default:10000
  }
});

module.exports = FundSchema