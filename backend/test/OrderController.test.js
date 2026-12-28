jest.mock("../model/Holdingmodel");
jest.mock("../model/Positionmodel");
jest.mock("../model/Ordermodel");
jest.mock("../model/Fundmodel");

const {
  newOrdersController,
  SellController,
  orderController,
} = require("../controller/OrderController");
const Holdingmodel = require("../model/Holdingmodel");
const Positionmodel = require("../model/Positionmodel");
const Ordermodel = require("../model/Ordermodel");
const Fundmodel = require("../model/Fundmodel");

const makeRes = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
  send: jest.fn(),
});

const fakeDoc = (extra = {}) => ({
  save: jest.fn().mockResolvedValue({}),
  deleteOne: jest.fn().mockResolvedValue({}),
  ...extra,
});

beforeEach(() => {
  jest.resetAllMocks();
  Ordermodel.mockImplementation((data) => fakeDoc(data));
  Holdingmodel.mockImplementation((data) => fakeDoc(data));
  Positionmodel.mockImplementation((data) => fakeDoc(data));
});

// ---------- BUY ----------

test("buy invalid quantity", async () => {
  const req = {
    user: { id: "u1" },
    body: { name: "TCS", qty: 0, price: 100, mode: "Buy" },
  };
  const res = makeRes();
  await newOrdersController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("buy invalid price", async () => {
  const req = {
    user: { id: "u1" },
    body: { name: "TCS", qty: 2, price: -5, mode: "Buy" },
  };
  const res = makeRes();
  await newOrdersController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("buy fund account not found", async () => {
  const req = {
    user: { id: "u1" },
    body: { name: "TCS", qty: 2, price: 100, mode: "Buy" },
  };
  const res = makeRes();
  Holdingmodel.findOne.mockResolvedValue(null);
  Fundmodel.findOne.mockResolvedValue(null);
  await newOrdersController(req, res);
  expect(res.status).toHaveBeenCalledWith(404);
});

test("buy insufficient balance", async () => {
  const req = {
    user: { id: "u1" },
    body: { name: "TCS", qty: 2, price: 100, mode: "Buy" },
  };
  const res = makeRes();
  Holdingmodel.findOne.mockResolvedValue(null);
  Fundmodel.findOne.mockResolvedValue({ Amount: 50 });
  await newOrdersController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("buy success new holding", async () => {
  const req = {
    user: { id: "u1" },
    body: { name: "TCS", qty: 2, price: 100, mode: "Buy" },
  };
  const res = makeRes();
  Holdingmodel.findOne.mockResolvedValue(null);
  Positionmodel.findOne.mockResolvedValue(null);
  Fundmodel.findOne.mockResolvedValue({ Amount: 1000 });
  Fundmodel.findOneAndUpdate.mockResolvedValue({ Amount: 800 });
  await newOrdersController(req, res);
  expect(Fundmodel.findOneAndUpdate).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(200);
});

test("buy success existing holding updates average", async () => {
  const req = {
    user: { id: "u1" },
    body: { name: "TCS", qty: 2, price: 200, mode: "Buy" },
  };
  const res = makeRes();
  const holding = fakeDoc({ qty: 2, avg: 100 });
  Holdingmodel.findOne.mockResolvedValue(holding);
  Positionmodel.findOne.mockResolvedValue(null);
  Fundmodel.findOne.mockResolvedValue({ Amount: 1000 });
  Fundmodel.findOneAndUpdate.mockResolvedValue({ Amount: 600 });
  await newOrdersController(req, res);
  expect(holding.qty).toBe(4);
  expect(holding.avg).toBe(150);
  expect(holding.save).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(200);
});

// ---------- SELL ----------

test("sell invalid quantity", async () => {
  const req = { user: { id: "u1" }, body: { name: "TCS", price: 120, qty: 0 } };
  const res = makeRes();
  await SellController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("sell stock not in holding", async () => {
  const req = { user: { id: "u1" }, body: { name: "TCS", price: 120, qty: 1 } };
  const res = makeRes();
  Holdingmodel.findOne.mockResolvedValue(null);
  await SellController(req, res);
  expect(res.status).toHaveBeenCalledWith(404);
});

test("sell more than holding", async () => {
  const req = { user: { id: "u1" }, body: { name: "TCS", price: 120, qty: 5 } };
  const res = makeRes();
  Holdingmodel.findOne.mockResolvedValue(fakeDoc({ qty: 2, price: 100, avg: 90 }));
  await SellController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("sell fund account missing", async () => {
  const req = { user: { id: "u1" }, body: { name: "TCS", price: 120, qty: 1 } };
  const res = makeRes();
  Holdingmodel.findOne.mockResolvedValue(fakeDoc({ qty: 2, price: 100, avg: 90 }));
  Fundmodel.findOneAndUpdate.mockResolvedValue(null);
  await SellController(req, res);
  expect(res.status).toHaveBeenCalledWith(404);
});

test("sell partial keeps holding", async () => {
  const req = { user: { id: "u1" }, body: { name: "TCS", price: 120, qty: 1 } };
  const res = makeRes();
  const holding = fakeDoc({ qty: 3, price: 100, avg: 90 });
  Holdingmodel.findOne.mockResolvedValue(holding);
  Fundmodel.findOneAndUpdate.mockResolvedValue({ Amount: 1100 });
  Positionmodel.findOne.mockResolvedValue(null);
  await SellController(req, res);
  expect(holding.qty).toBe(2);
  expect(holding.save).toHaveBeenCalled();
  expect(holding.deleteOne).not.toHaveBeenCalled();
  expect(res.send).toHaveBeenCalledWith("Stock Detail Save Successfully!");
});

test("sell all deletes holding", async () => {
  const req = { user: { id: "u1" }, body: { name: "TCS", price: 120, qty: 2 } };
  const res = makeRes();
  const holding = fakeDoc({ qty: 2, price: 100, avg: 90 });
  Holdingmodel.findOne.mockResolvedValue(holding);
  Fundmodel.findOneAndUpdate.mockResolvedValue({ Amount: 1200 });
  Positionmodel.findOne.mockResolvedValue(null);
  await SellController(req, res);
  expect(holding.deleteOne).toHaveBeenCalled();
  expect(res.send).toHaveBeenCalledWith("Stock Detail Save Successfully!");
});

// ---------- ALL ORDERS ----------

test("orderController returns all orders", async () => {
  const req = { user: { id: "u1" } };
  const res = makeRes();
  const orders = [{ name: "TCS" }, { name: "INFY" }];
  Ordermodel.find.mockResolvedValue(orders);
  await orderController(req, res);
  expect(Ordermodel.find).toHaveBeenCalledWith({ userId: "u1" });
  expect(res.json).toHaveBeenCalledWith(orders);
});