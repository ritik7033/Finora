const axios = require("axios")
const Holdingmodel = require("../model/Holdingmodel")
const Positionmodel = require("../model/Positionmodel");
const Ordermodel = require("../model/Ordermodel");
const Fundmodel = require("../model/Fundmodel")

// Fetches the live price on the server, so the browser cannot fake it
const getLivePrice = async (name) => {
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.UPSTOCK_ACCESS_TOKEN}`
  }
  const search = await axios.get(`${process.env.UPSTOCK_URL}/v2/instruments/search`, {
    headers,
    params: { query: name, exchanges: "BSE", segments: "EQ" }
  })
  const instrumentKey = search.data.data?.[0]?.instrument_key
  if (!instrumentKey) return null

  const priceData = await axios.get(`${process.env.UPSTOCK_URL}/v3/market-quote/ltp`, {
    headers,
    params: { instrument_key: instrumentKey }
  })
  const [quote] = Object.values(priceData.data.data ?? {})
  const price = Number(quote?.last_price)
  return Number.isFinite(price) && price > 0 ? price : null
}

module.exports.newOrdersController = async (req, res) => {
  const qty = Number(req.body.qty)
  if (!Number.isInteger(qty) || qty <= 0) {
    return res.status(400).json({ message: "Invalid quantity" });
  }

  let livePrice
  try {
    livePrice = await getLivePrice(req.body.name)
  } catch (err) {
    console.log(err.response?.data || err.message)
    return res.status(502).json({ message: "Could not fetch live price" })
  }
  if (!livePrice) {
    return res.status(502).json({ message: "Live price not available" })
  }

  let neworder = new Ordermodel({
    userId: req.user.id,
    name: req.body.name,
    qty: qty,
    price: livePrice,
    mode: req.body.mode
  })

  if (req.body.mode === "Buy") {
    const holding = await Holdingmodel.findOne({ userId: req.user.id, name: req.body.name })
    const amount = await Fundmodel.findOne({ userId: req.user.id })
    const BuyAmount = livePrice * qty;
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
      const totalQty = holding.qty + qty;
      const oldCost = holding.avg * holding.qty;
      const newCost = qty * livePrice
      holding.avg = (oldCost + newCost) / totalQty;
      holding.qty = totalQty
      await holding.save()
    } else {
      const newHolding = new Holdingmodel({ userId: req.user.id, name: req.body.name, qty: qty, avg: livePrice, price: livePrice });
      await newHolding.save();
    }
    const position = await Positionmodel.findOne({ userId: req.user.id, name: req.body.name })
    if (position) {
      const totalQty = position.qty + qty;
      const oldCost = position.avg * position.qty;
      const newCost = qty * livePrice
      position.avg = (oldCost + newCost) / totalQty;
      position.qty = totalQty
      await position.save()
    } else {
      const newPosition = new Positionmodel({
        userId: req.user.id,
        name: req.body.name,
        qty: qty, avg: livePrice,
        price: livePrice,
        product: "CNC",
        realizedPnL: 0,
        tradeDate: new Date()
      });
      await newPosition.save();
    }
    neworder.status = "executed"
  }

  await neworder.save();
  return res.status(200).json({ message: "Stock purchased successfully" })
}

module.exports.SellController = async (req, res) => {
  try {
    const { name, qty } = req.body;
    if (!Number.isInteger(Number(qty)) || Number(qty) <= 0) {
      return res.status(400).send("Invalid quantity");
    }
    const Sellstock = await Holdingmodel.findOne({ userId: req.user.id, name })
    if (!Sellstock) {
      return res.status(404).send("Stock not found in holding");
    }

    const price = await getLivePrice(name)
    if (!price) {
      return res.status(502).send("Live price not available");
    }

    const SellAmount = price * Number(qty);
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
      const realizedPnL = (price - position.avg) * sellQty;
      position.realizedPnL = (position.realizedPnL ?? 0) + realizedPnL;
      position.qty -= sellQty;
      await position.save();
    } else {
      const sellQty = Number(qty)
      const realizedPnL = (price - Sellstock.avg) * sellQty;
      const newPosition = new Positionmodel({
        userId: req.user.id,
        name,
        qty: Sellstock.qty,
        avg: Sellstock.avg,
        price: price,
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
      mode: "Sell",
      status: "executed"
    })
    await newOrder.save();
    res.send("Stock Detail Save Successfully!")
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
}

module.exports.orderController = async (req, res) => {
  const AllOrder = await Ordermodel.find({ userId: req.user.id })
  res.json(AllOrder)
}