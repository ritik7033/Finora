const express = require("express")
const router = express.Router();
const middleware = require("../AuthmiddleWare")
const OrderController = require("../controller/OrderController")

//new order
router.route("/neworder")
.post(middleware,OrderController.newOrdersController)

//sell route
router.route("/sellstock")
.post(middleware,OrderController.SellController)

//order
router.route("/order")
.get(middleware,OrderController.orderController)



module.exports = router;