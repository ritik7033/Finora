jest.mock("../model/Usermodel");
jest.mock("../utils/mailer");
jest.mock("bcryptjs");
jest.mock("jsonwebtoken");

const { SignUpController, SignInController ,verifyOTPController,LogOutController } = require("../controller/userController");
const Usermodel = require("../model/Usermodel");
const mailer = require("../utils/mailer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const makeRes = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
  cookie: jest.fn(),
});

beforeEach(() => {
  jest.clearAllMocks();
});

test("signup missing fields", async () => {
  const req = { body: {} };
  const res = makeRes();
  await SignUpController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("signup success", async () => {
  const req = {
    body: { name: "ritik", email: "test@example.com", password: "1234" },
  };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue(null);
  Usermodel.mockImplementation(() => ({
    _id: "abc123",
    save: jest.fn().mockResolvedValue({}),
  }));
  bcrypt.hash.mockResolvedValue("hashed");
  mailer.mockResolvedValue();
  await SignUpController(req, res);
  expect(res.status).toHaveBeenCalledWith(200);
  expect(mailer).toHaveBeenCalled();
});

test("signup existing email", async () => {
  const req = {
    body: { name: "ritik", email: "test@example.com", password: "1234" },
  };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue({ email: "test@example.com" });
  await SignUpController(req, res);
  expect(res.status).toHaveBeenCalledWith(409);
});

test("login missing fields", async () => {
  const req = { body: {} };
  const res = makeRes();
  await SignInController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("login wrong password", async () => {
  const req = { body: { email: "test@example.com", password: "wrong" } };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue({
    _id: "abc123",
    password: "hashed",
    isVerified: true,
  });
  bcrypt.compare.mockResolvedValue(false);
  await SignInController(req, res);
  expect(res.status).toHaveBeenCalledWith(401);
});

test("login success", async () => {
  const req = { body: { email: "test@example.com", password: "1234" } };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue({
    _id: "abc123",
    password: "hashed",
    isVerified: true,
  });
  bcrypt.compare.mockResolvedValue(true);
  jwt.sign.mockReturnValue("fake-token");
  await SignInController(req, res);
  expect(res.cookie).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(200);
});

test("verify otp wrong email", async () => {
  const req = { body: { email: "nope@example.com", otp: "123456" } };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue(null);
  await verifyOTPController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("verify otp expired", async () => {
  const req = { body: { email: "test@example.com", otp: "123456" } };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue({
    otpExpiresAt: Date.now() - 1000,
    otpHash: "hashed",
  });
  await verifyOTPController(req, res);
  expect(res.status).toHaveBeenCalledWith(400);
});

test("verify otp success", async () => {
  const req = { body: { email: "test@example.com", otp: "123456" } };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue({
    id: "abc123",
    otpExpiresAt: Date.now() + 100000,
    otpHash: "hashed",
    save: jest.fn().mockResolvedValue({}),
  });
  bcrypt.compare.mockResolvedValue(true);
  jwt.sign.mockReturnValue("fake-token");
  await verifyOTPController(req, res);
  expect(res.cookie).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(200);
});

test("logout clears cookie", () => {
  const req = {};
  const res = { ...makeRes(), clearCookie: jest.fn() };
  LogOutController(req, res);
  expect(res.clearCookie).toHaveBeenCalledWith("token");
  expect(res.status).toHaveBeenCalledWith(200);
});

test("login unverified user", async () => {
  const req = { body: { email: "test@example.com", password: "1234" } };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue({
    _id: "abc123",
    password: "hashed",
    isVerified: false,
  });
  await SignInController(req, res);
  expect(res.status).toHaveBeenCalledWith(403);
});

test("signup mailer fails", async () => {
  const req = {
    body: { name: "ritik", email: "test@example.com", password: "1234" },
  };
  const res = makeRes();
  Usermodel.findOne.mockResolvedValue(null);
  Usermodel.deleteOne = jest.fn().mockResolvedValue({});
  Usermodel.mockImplementation(() => ({
    _id: "abc123",
    save: jest.fn().mockResolvedValue({}),
  }));
  bcrypt.hash.mockResolvedValue("hashed");
  mailer.mockRejectedValue(new Error("mail down"));
  await SignUpController(req, res);
  expect(Usermodel.deleteOne).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(500);
});