const { Schema } = require("mongoose")

const OrderSchema = new Schema({
    userId: Schema.Types.ObjectId,
    name: String,
    qty: Number,
    price: Number,
    mode: String,
    status: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = OrderSchema;