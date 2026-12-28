const express = require("express")
const router = express.Router();
const middleware = require("../AuthmiddleWare")
const PortfolioController= require("../controller/PortfolioController")


//AllPoswition Route
router.route("/allposition")
.get(middleware,PortfolioController.PositionController)

//holdingRoute
router.route("/allholding")
.get(middleware,PortfolioController.HoldingController)

module.exports=router