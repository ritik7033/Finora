jest.mock("../model/Fundmodel");

const {
  FundController,
  WithdrawController,
  EquityController,
} = require("../controller/fundController");
const Fundmodel = require("../model/Fundmodel");

const makeRes = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
  send: jest.fn(),
});

beforeEach(() => {
  jest.resetAllMocks();
});



test("add fund invalid amount", async () => {
  const req = { user: { id: "u1" }, body: { Amount: "abc" } };
  const res = makeRes();
  await FundController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(Fundmodel.findOneAndUpdate).not.toHaveBeenCalled();
});

test("add fund zero or negative amount", async () => {
  const res = makeRes();
  await FundController({ user: { id: "u1" }, body: { Amount: 0 } }, res);
  expect(res.status).toHaveBeenCalledWith(400);

  const res2 = makeRes();
  await FundController({ user: { id: "u1" }, body: { Amount: -50 } }, res2);
  expect(res2.status).toHaveBeenCalledWith(400);
});

test("add fund success for existing account", async () => {
  const req = { user: { id: "u1" }, body: { Amount: 500 } };
  const res = makeRes();
  Fundmodel.findOneAndUpdate.mockResolvedValue({ Amount: 1500 });
  await FundController(req, res);
  expect(Fundmodel.findOneAndUpdate).toHaveBeenCalledWith(
    { userId: "u1" },
    { $inc: { Amount: 500 } },
    expect.anything()
  );
  expect(res.status).toHaveBeenCalledWith(200);
});

test("add fund creates account when none exists", async () => {
  const req = { user: { id: "u1" }, body: { Amount: 500 } };
  const res = makeRes();
  const save = jest.fn().mockResolvedValue({});
  Fundmodel.mockImplementation((data) => ({ ...data, save }));
  Fundmodel.findOneAndUpdate.mockResolvedValue(null);
  await FundController(req, res);
  expect(Fundmodel).toHaveBeenCalledWith({ userId: "u1", Amount: 1500 });
  expect(save).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(200);
});


test("withdraw invalid amount", async () => {
  const req = { user: { id: "u1" }, body: { Amount: "abc" } };
  const res = makeRes();
  await WithdrawController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(Fundmodel.findOneAndUpdate).not.toHaveBeenCalled();
});

test("withdraw amount below one rupee", async () => {
  const req = { user: { id: "u1" }, body: { Amount: 0.5 } };
  const res = makeRes();
  await WithdrawController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(Fundmodel.findOneAndUpdate).not.toHaveBeenCalled();
});

test("withdraw insufficient balance", async () => {
  const req = { user: { id: "u1" }, body: { Amount: 5000 } };
  const res = makeRes();
  Fundmodel.findOneAndUpdate.mockResolvedValue(null);
  await WithdrawController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("withdraw success", async () => {
  const req = { user: { id: "u1" }, body: { Amount: 200 } };
  const res = makeRes();
  Fundmodel.findOneAndUpdate.mockResolvedValue({ Amount: 800 });
  await WithdrawController(req, res);
  expect(Fundmodel.findOneAndUpdate).toHaveBeenCalledWith(
    { userId: "u1", Amount: { $gte: 200 } },
    { $inc: { Amount: -200 } },
    expect.anything()
  );
  expect(res.status).toHaveBeenCalledWith(200);
});



test("equity returns fund details", async () => {
  const req = { user: { id: "u1" } };
  const res = makeRes();
  const fund = { userId: "u1", Amount: 1000 };
  Fundmodel.findOne.mockResolvedValue(fund);
  await EquityController(req, res);
  expect(Fundmodel.findOne).toHaveBeenCalledWith({ userId: "u1" });
  expect(res.json).toHaveBeenCalledWith(fund);
});