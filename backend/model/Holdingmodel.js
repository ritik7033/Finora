const { model } = require("mongoose")

const HoldingSchema=require("../schema/HoldingSchema")

const Holdingmodel =  model("holding",HoldingSchema);

module.exports = Holdingmodel;