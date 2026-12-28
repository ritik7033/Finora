const express = require("express")
const router = express.Router();
const middleware = require("../AuthmiddleWare")
const apiController = require("../controller/apiController")

router.route("/trending")
.get(middleware,apiController.TrendingController)
router.route("/industry_search")
.get(middleware,apiController.industry_search)
router.route("/historical_data")
.get(middleware,apiController.historicalData)

module.exports=router