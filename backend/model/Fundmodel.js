const { model } = require("mongoose")
const FundSchema = require("../schema/FundSchema")

const Fundmodel = model("wallet", FundSchema)

module.exports = Fundmodel;