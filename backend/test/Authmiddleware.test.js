jest.mock("jsonwebtoken");

const jwt = require("jsonwebtoken");
const AuthmidleWare = require("../AuthmiddleWare");

const makeRes = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
});

beforeEach(() => {
  jest.clearAllMocks();
});

test("no token gives 401", () => {
  const req = { cookies: {} };
  const res = makeRes();
  const next = jest.fn();

  AuthmidleWare(req, res, next);

  expect(res.status).toHaveBeenCalledWith(401);
  expect(next).not.toHaveBeenCalled();
});

test("invalid token gives 401", () => {
  const req = { cookies: { token: "bad" } };
  const res = makeRes();
  const next = jest.fn();
  jwt.verify.mockImplementation(() => {
    throw new Error("invalid");
  });

  AuthmidleWare(req, res, next);

  expect(res.status).toHaveBeenCalledWith(401);
  expect(next).not.toHaveBeenCalled();
});

test("valid token calls next", () => {
  const req = { cookies: { token: "good" } };
  const res = makeRes();
  const next = jest.fn();
  jwt.verify.mockReturnValue({ id: "abc123" });

  AuthmidleWare(req, res, next);

  expect(req.user).toEqual({ id: "abc123" });
  expect(next).toHaveBeenCalled();
});