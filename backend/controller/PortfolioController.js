const Holdingmodel = require("../model/Holdingmodel")
const Positionmodel = require("../model/Positionmodel");



module.exports.HoldingController = async (req, res) => {
  const allHoldings = await Holdingmodel.find({ userId: req.user.id })
  res.json(allHoldings)
}

//Loading Position Data
module.exports.PositionController = async (req, res) => {
  const startDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const allPosition = await Positionmodel.find({
    userId: req.user.id,
    tradeDate: { $gte: startDate }
  })
  res.json(allPosition)
}