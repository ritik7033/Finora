
const Fundmodel = require("../model/Fundmodel")


module.exports.FundController = async (req, res) => {
  const amount = Number(req.body.Amount)
  if (!Number.isFinite(amount) || amount <= 0)
    return res.status(400).send("Invalid amount");

  const AllFund = await Fundmodel.findOneAndUpdate(
    { userId: req.user.id },
    { $inc: { Amount: amount } },
    { new: true }
  )
  if (!AllFund) {
    const createFund = new Fundmodel({ userId: req.user.id, Amount: 1000 + amount })
    await createFund.save()
  }
  console.log(Fundmodel.data)
  return res.status(200).json({ message: "Fund Added Sucessfully" });
}

module.exports.WithdrawController = async (req, res) => {
  const amount = Number(req.body.Amount);
  if (!Number.isFinite(amount) || amount < 1) {
    return res.status(400).json({ message: "Please enter an amount of at least ₹1." })
  }
  const WithdrawAmount = await Fundmodel.findOneAndUpdate(
    { userId: req.user.id, Amount: { $gte: amount } },
    { $inc: { Amount: -amount } },
    { returnDocument: "after" }
  );
  if (!WithdrawAmount) {
    return res.status(400).send("insufficient balance");
  }

  return res.status(200).json({ message: "Amount Withdrawl Sucessfully" })
}

module.exports.EquityController = async (req, res) => {
  const EquityDetail = await Fundmodel.findOne({ userId: req.user.id })
  res.json(EquityDetail)
}