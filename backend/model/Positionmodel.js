const { model } = require("mongoose")
const PositionSchema  = require("../schema/PositionSchema")
const Positionmodel =  model("position", PositionSchema)

module.exports = Positionmodel;