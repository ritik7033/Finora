const express = require("express")
const router = express.Router();
const middleware = require("../AuthmiddleWare");
const userController = require("../controller/userController")


//singUp Router
router.route("/signup")
.post(userController.SignUpController);

router.route("/isverify")
.post(userController.verifyOTPController)

//LogOut Router 
router.route("/logout")
.post(userController.LogOutController)

//SignIn Router
router.route("/login")
.post(userController.SignInController)

//me Router
router.route("/me")
.get(middleware, userController.MeController);

//google verification
router.route("/google/auth")
.post(userController.GoogleVerify);

module.exports=router
