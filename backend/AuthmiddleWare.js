const jwt = require("jsonwebtoken")

const AuthmidleWare = (req, res, next) => {
  const token = req.cookies.token;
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