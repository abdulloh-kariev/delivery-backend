const express = require("express")
const orderRouter = express.Router()
const orderController = require("../controller/orderController")
const authMiddleware = require("../middlewares/authMiddleware")
const roleMiddleware = require("../middlewares/roleMiddleware")

orderRouter.get("/orders", orderController.getOrders)

orderRouter.get("/orders/stats", orderController.getStats)

orderRouter.post("/orders", orderController.createOrder)

orderRouter.get("/orders/:id", orderController.getOrderById)

orderRouter.put("/orders/:id", orderController.updateOrderById)

orderRouter.delete("/orders/:id", orderController.deleteOrderById)

module.exports = orderRouter