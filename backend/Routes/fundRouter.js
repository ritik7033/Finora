const express = require("express")
const router = express.Router();
const middleware = require("../AuthmiddleWare")
const fundController = require("../controller/fundController")

//fund Conteoller
router.route("/fund")
  .post(middleware, fundController.FundController)

//Withdraw Router 
router.route("/withdraw")
  .post(middleware, fundController.WithdrawController)

////equity Router 
router.route("/equity")
  .get(middleware, fundController.EquityController)

router.route("/fund-activity")
  .get(middleware, fundController.FundActivityController);

module.exports = router