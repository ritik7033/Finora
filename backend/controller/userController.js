const jwt = require("jsonwebtoken");
const Usermodel = require("../model/Usermodel")
const bcrypt = require("bcryptjs")
const jwt_secret = process.env.JWT_SECRET;
const crypto = require("node:crypto")
const mailer = require("../utils/mailer")




//singup controller
module.exports.SignUpController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in your name, email and password." });
    }

    const existingUser = await Usermodel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "This email is already registered. Please log in instead." });
    }

    const otp = crypto.randomInt(100000, 1000000);
    const otpExpiresAt = Date.now() + 5 * 60 * 1000;

    const otpHash = await bcrypt.hash(String(otp), 12);
    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new Usermodel({
      name,
      email,
      password: hashedPassword,
      otpHash,
      otpExpiresAt,
    });
    await newUser.save();

    try {
      await mailer(email, otp);
    } catch (mailError) {
      console.error("Mailer error:", mailError);
      await Usermodel.deleteOne({ _id: newUser._id });
      return res.status(500).json({ message: "Could not send OTP. Please try again." });
    }

    return res.status(200).json({ message: "OTP sent to your email. It is valid for 5 minutes." });
  } catch (error) {
    console.error("SignUp error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

module.exports.verifyOTPController = async (req, res) => {
  const { email, otp } = req.body;
  const FindUser = await Usermodel.findOne({ email })
  if (!FindUser) {
    return res.status(400).json({ message: "Invalid Email or OTP" })
  }
  if (FindUser.otpExpiresAt < Date.now()) {
    return res.status(400).json({ message: "OTP Expire" })
  }
  const Ismatched = await bcrypt.compare(String(otp), FindUser.otpHash)
  if (!Ismatched) {
    return res.status(400).json({ message: "Invalid OTP" })
  }
  FindUser.isVerified = true
  FindUser.otpHash = undefined
  FindUser.otpExpiresAt = undefined
  await FindUser.save()
  const token = jwt.sign({ id: FindUser.id }, jwt_secret, { expiresIn: "7d" })
  res.cookie(
    "token", token,
    {
      httpOnly: true,
      sameSite: "none",
      secure:true,
      maxAge: 7 * 24 * 60 * 60 * 1000
    }
  )
  return res.status(200).json({ message: "otp verify successfully" ,token})
}

//SignUp Controller
module.exports.LogOutController = (req, res) => {
  res.clearCookie("token",{
       sameSite: "none",
       httpOnly:true,
      secure:true
  });
  return res.status(200).json({ message: "logout Sucessful" })
}

//LogIn Controller 
module.exports.SignInController = async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json("Email or password are required !")
  }
  const user = await Usermodel.findOne({ email })
  if (!user) {
    return res.status(401).json("invalid email or password")
  }
  if (!user.isVerified) {
    return res.status(403).json({ message: "Please verify your email first" });
  }

  const auth = await bcrypt.compare(password, user.password)
  if (!auth) {
    return res.status(401).json("invalid email or password")
  }
  const token = jwt.sign({ id: user._id }, jwt_secret, { expiresIn: "7d" })
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "none",
    secure:true,
    maxAge: 7 * 24 * 60 * 60 * 1000
  })

  return res.status(200).json({ message: "login sucessful",token })

}

//me controller 
module.exports.MeController = async (req, res) => {
  const FindUser = await Usermodel.findById(req.user.id).select("name")
  return res.status(200).json({ user: FindUser })
}