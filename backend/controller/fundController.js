
const Fundmodel = require("../model/Fundmodel")
const FundTransactionModel = require("../model/FundTransactionModel");

module.exports.FundController = async (req, res) => {
  const amount = Number(req.body.Amount);

  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const fund = await Fundmodel.db.transaction(async (session) => {
    const updatedFund = await Fundmodel.findOneAndUpdate(
      { userId: req.user.id },
      { $inc: { Amount: amount } },
      { new: true, session }
    );

    if (!updatedFund) return null;

    await new FundTransactionModel({
      userId: req.user.id,
      mode: "Add",
      amount,
    }).save({ session });

    return updatedFund;
  });

  if (!fund) {
    return res.status(404).json({ message: "Fund account not found" });
  }

  return res.status(200).json({ message: "Funds added successfully" });
};

module.exports.WithdrawController = async (req, res) => {
  const amount = Number(req.body.Amount);
  if (!Number.isFinite(amount) || amount < 1) {
    return res.status(400).json({ message: "Please enter an amount of at least ₹1." })
  }
  const WithdrawAmount = await Fundmodel.db.transaction(async (session) => {
    const updatedFund = await Fundmodel.findOneAndUpdate(
      { userId: req.user.id, Amount: { $gte: amount } },
      { $inc: { Amount: -amount } },
      { new: true, session }
    );

    if (!updatedFund) return null;

    await new FundTransactionModel({
      userId: req.user.id,
      mode: "Withdraw",
      amount,
    }).save({ session });

    return updatedFund;
  });
  if (!WithdrawAmount) {
    return res.status(400).send("insufficient balance");
  }

  return res.status(200).json({ message: "Amount Withdrawl Sucessfully" })
}

module.exports.EquityController = async (req, res) => {
  const EquityDetail = await Fundmodel.findOne({ userId: req.user.id })
  res.json(EquityDetail)
}

module.exports.FundActivityController = async (req, res) => {
  const activity = await FundTransactionModel
    .find({ userId: req.user.id })
    .sort({ createdAt: -1 });

  return res.json(activity);
};