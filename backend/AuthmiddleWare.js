const jwt = require("jsonwebtoken")

const AuthmidleWare = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const headerToken =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;
  const validHeaderToken =
    headerToken && headerToken !== "undefined" && headerToken !== "null"
      ? headerToken
      : null;
  const token = validHeaderToken || req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "token missing" })
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid or expire token" })
  }
}

module.exports = AuthmidleWare;