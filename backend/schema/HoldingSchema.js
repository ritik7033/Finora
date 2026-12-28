const { Schema } = require("mongoose")

const HoldingSchema = new Schema({
    userId: Schema.Types.ObjectId,
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
})

module.exports = HoldingSchema;