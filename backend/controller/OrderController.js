const Holdingmodel = require("../model/Holdingmodel")
const Positionmodel = require("../model/Positionmodel");
const Ordermodel = require("../model/Ordermodel");
const Fundmodel = require("../model/Fundmodel")


module.exports.newOrdersController = async (req, res) => {
  let neworder = new Ordermodel({
    userId: req.user.id,
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode
  })
  if (!Number.isInteger(neworder.qty) || neworder.qty <= 0) {
    return res.status(400).json({ message: "Invalid quantity" });
  }

  if (!Number.isFinite(neworder.price) || neworder.price <= 0) {
    return res.status(400).json({ message: "Invalid price" });
  }
  if (req.body.mode === "Buy") {
    const holding = await Holdingmodel.findOne({ userId: req.user.id, name: req.body.name })
    const amount = await Fundmodel.findOne({ userId: req.user.id })
    const BuyAmount = neworder.price * neworder.qty;
    if (!amount) {
      return res.status(404).json({ message: "Fund account not found" });
    }
    if (amount.Amount < BuyAmount) {
      return res.status(400).json({ message: "Insufficient balance" })
    } else {
      const AllFund = await Fundmodel.findOneAndUpdate(
        { userId: req.user.id, Amount: { $gte: BuyAmount } },
        { $inc: { Amount: -BuyAmount } },
        { returnDocument: "after" }
      )
      if (!AllFund) {
        return res.status(404).json({ message: "Insufficient balance" });
      }

    }

    if (holding) {
      const totalQty = holding.qty + Number(req.body.qty);
      const oldCost = holding.avg * holding.qty;
      const newCost = Number(req.body.qty) * Number(req.body.price)
      holding.avg = (oldCost + newCost) / totalQty;
      holding.qty = totalQty
      await holding.save()

    } else {
      const newHolding = new Holdingmodel({ userId: req.user.id, name: req.body.name, qty: req.body.qty, avg: Number(req.body.price), price: Number(req.body.price) });
      await newHolding.save();
    }
    const position = await Positionmodel.findOne({ userId: req.user.id, name: req.body.name })
    if (position) {
      const totalQty = position.qty + Number(req.body.qty);
      const oldCost = position.avg * position.qty;
      const newCost = Number(req.body.qty) * Number(req.body.price)
      position.avg = (oldCost + newCost) / totalQty;
      position.qty = totalQty
      await position.save()
    } else {
      const newPosition = new Positionmodel({
        userId: req.user.id,
        name: req.body.name,
        qty: req.body.qty, avg: Number(req.body.price),
        price: Number(req.body.price),
        product: "CNC",
        realizedPnL: 0,
        tradeDate: new Date()
      });
      await newPosition.save();
    }
  }

  await neworder.save();
  return res.status(200).json({ message: "Stock purchased successfully" })
}

module.exports.SellController = async (req, res) => {
  try {
    const { name, price, qty } = req.body;
    if (!Number.isInteger(Number(qty)) || Number(qty) <= 0) {
      return res.status(400).send("Invalid quantity");
    }
    const Sellstock = await Holdingmodel.findOne({ userId: req.user.id, name })
    if (!Sellstock) {
      return res.status(404).send("Stock not found in holding");
    }
    const SellAmount = Sellstock.price * Number(qty);
    if (!Number.isInteger(Sellstock.qty) || Sellstock.qty <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }



    if (Sellstock.qty < Number(qty)) {
      return res.status(400).send("insufficient stock");
    } else {
      const AddSellFund = await Fundmodel.findOneAndUpdate({ userId: req.user.id }, { $inc: { Amount: SellAmount } }, { returnDocument: "after" })
      if (!AddSellFund) {
        return res.status(404).json({ message: "Fund account not found" });
      }

    }
    const today = new Date();

    const position = await Positionmodel.findOne({
      userId: req.user.id,
      name,
      product: "CNC",
      tradeDate: {
        $gte: new Date(
          today.toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata"
          }) + "T00:00:00+05:30"
        ),
        $lte: today
      }
    });
    if (position) {
      const sellQty = Math.min(Number(qty), Math.max(0, position.qty));
      const realizedPnL = (Number(price) - position.avg) * sellQty;
      position.realizedPnL = (position.realizedPnL ?? 0) + realizedPnL;
      position.qty -= sellQty;
      await position.save();
    } else {
      const sellQty = Number(qty)
      const realizedPnL = (Number(price) - Sellstock.avg) * sellQty;
      const newPosition = new Positionmodel({
        userId: req.user.id,
        name,
        qty: 0,
        avg: Sellstock.avg,
        price: Number(price),
        product: "CNC",
        realizedPnL,
        tradeDate: new Date()
      });
      await newPosition.save();
    }
    Sellstock.qty -= Number(qty);

    if (Sellstock.qty == 0) {
      await Sellstock.deleteOne({})
    } else {
      await Sellstock.save();
    }
    const newOrder = new Ordermodel({
      userId: req.user.id,
      name,
      qty,
      price,
      mode: "Sell"
    })
    await newOrder.save();
    res.send("Stock Detail Save Successfully!")
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }

}

module.exports.orderController= async (req, res) => {
  const AllOrder = await Ordermodel.find({ userId: req.user.id })
  res.json(AllOrder)
}