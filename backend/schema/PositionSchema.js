const { Schema } = require("mongoose");

const PositionSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  product: {
    type: String,

  },

  name: {
    type: String,
    required: true,
    trim: true
  },

  qty: {
    type: Number,
    required: true,
   
  },

  avg: {
    type: Number,
    required: true,
    
  },

  price: {
    type: Number,
    
  },

  realizedPnL: {
    type: Number,
    
  },

  net: String,
  day: String,

  isLoss: {
    type: Boolean,
    default: false
  },

  tradeDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = PositionSchema;