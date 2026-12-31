const jwt = require("jsonwebtoken");
const Usermodel = require("../model/Usermodel")
const bcrypt = require("bcryptjs")
const jwt_secret = process.env.JWT_SECRET;
const crypto = require("node:crypto")
const mailer = require("../utils/brabo")
const Fundmodel = require("../model/Fundmodel")
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_AUTH)


//singup controller
module.exports.SignUpController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in your name, email and password." });
    }

    const existingUser = await Usermodel.findOne({ email });

    if (existingUser && existingUser.isVerified == true) {
      return res.status(409).json({ message: "This email is already registered. Please log in instead." });
    }

    const otp = crypto.randomInt(100000, 1000000);
    const otpExpiresAt = Date.now() + 5 * 60 * 1000;
    const otpHash = await bcrypt.hash(String(otp), 12);
    const hashedPassword = await bcrypt.hash(password, 12);

    if (existingUser) {
      existingUser.name = name;
      existingUser.password = hashedPassword;
      existingUser.otpHash = otpHash;
      existingUser.otpExpiresAt = otpExpiresAt;
      existingUser.otpAtempt = 0
      await existingUser.save()
      try {
        await mailer(email, otp);
      } catch (mailError) {
        console.error("Mailer error:", mailError);
        return res.status(500).json({ message: "Could not send OTP. Please try again." });
      }
      return res.status(200).json({ message: "valid for 5 minutes" })
    }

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
  try {
    const { email, otp } = req.body;
    if (typeof email !== "string") {
      return res.status(400).json({ message: "Invalid email" })
    }
    const FindUser = await Usermodel.findOne({ email })
    if (!FindUser) {
      return res.status(400).json({ message: "Invalid Email or OTP" })
    }
    if (!FindUser.otpHash) {
      return res.status(400).json({ message: "otp not found" })
    }
    if (FindUser.otpExpiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP Expire" })
    }
    if (FindUser.otpAtempt >= 5) {
      return res.status(429).json({ message: "Too many attempts. Please request a new OTP." })
    }
    const Ismatched = await bcrypt.compare(String(otp), FindUser.otpHash)

    if (!Ismatched) {
      FindUser.otpAtempt += 1
      await FindUser.save()
      return res.status(400).json({ message: "Invalid OTP" })
    }
    await Fundmodel.updateOne(
      { userId: FindUser._id },
      { $setOnInsert: { Amount: 10000, opening_balance: 10000 } },
      { upsert: true }
    );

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
        secure: true,
        maxAge: 7 * 24 * 60 * 60 * 1000
      }
    )
    return res.status(200).json({ message: "otp verify successfully", token })
  } catch (error) {
    console.error("SignUp error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again later." });
  }

}

//SignUp Controller
module.exports.LogOutController = (req, res) => {
  res.clearCookie("token", {
    sameSite: "none",
    httpOnly: true,
    secure: true
  });
  return res.status(200).json({ message: "logout Sucessful" })
}

//LogIn Controller 
module.exports.SignInController = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json("Email or password are required !")
    }
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Invalid email or password" })
    }
    const user = await Usermodel.findOne({ email })
    if (!user) {
      return res.status(401).json("invalid email or password")
    }
    if (!user.isVerified) {
      return res.status(403).json({ message: "Please verify your email first" });
    }
    if (!user.password) {
      return res.status(400).json({ message: "please login with google" })
    }

    const auth = await bcrypt.compare(password, user.password)
    if (!auth) {
      return res.status(401).json("invalid email or password")
    }
    const token = jwt.sign({ id: user._id }, jwt_secret, { expiresIn: "7d" })
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000
    })

    return res.status(200).json({ message: "login sucessful", token })
  } catch (err) {
    console.error("SignUp error:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again later." });
  }

}

//me controller 
module.exports.MeController = async (req, res) => {
  try {
    const FindUser = await Usermodel.findById(req.user.id).select("name")
    return res.status(200).json({ user: FindUser })
  } catch (error) {
    console.error("SignUp error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again later." });
  }

}

module.exports.GoogleVerify = async (req, res) => {
  try {
    const { credential } = req.body
    if (!credential) {
      return res.status(400).json({ message: "google credential is required" })
    }
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_AUTH
    })
    const payload = ticket.getPayload();
    if (!payload.email_verified) {
      return res.status(400).json({ message: "Email not verified" })
    }
    const userid = payload['sub'];

    let user = await Usermodel.findOne({ googleId: userid })
    if (!user) {
      const SignInDetail = await Usermodel.findOne({ email: payload.email })
      if (SignInDetail && SignInDetail.isVerified == true && payload.email_verified == true) {
        SignInDetail.googleId = userid
        await SignInDetail.save()
        user = SignInDetail
      }
      if (SignInDetail && !user) {
        return res.status(400).json({ message: "please login your email" })
      }
      if (!user) {
        user = await Usermodel.create({
          googleId: userid,
          name: payload.name,
          email: payload.email,
          isVerified: payload.email_verified == true

        })
      }
    }
    await Fundmodel.updateOne(
      { userId: user._id },
      { $setOnInsert: { Amount: 10000, opening_balance: 10000 } },
      { upsert: true }
    );
    const token = jwt.sign({ id: user._id }, jwt_secret, { expiresIn: "7d" })
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).json({ message: "google verified",token })
  } catch (err) {
    console.log(err)
    return res.status(401).json({ message: "google login failed" })
  }
}