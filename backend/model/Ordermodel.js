const { model } = require("mongoose")

const  OrderSchema  = require("../schema/OrderSchema")

const OrderModel =  model("orders",OrderSchema)

module.exports = OrderModel;