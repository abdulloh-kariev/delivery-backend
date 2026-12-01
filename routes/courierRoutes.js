const express = require("express")
const courierRouter = express.Router()
const courierController = require("../controller/courierController")
const authMiddleware = require("../middlewares/authMiddleware")
const roleMiddleware = require("../middlewares/roleMiddleware")

courierRouter.get("/couriers", courierController.getCouriers)

courierRouter.post("/couriers", courierController.createCourier)

courierRouter.get("/couriers/:id", courierController.getCouriers)

courierRouter.put("/couriers/:id", courierController.updateCourierById)

courierRouter.delete("/couriers/:id", courierController.deleteCourierById)

module.exports = courierRouter