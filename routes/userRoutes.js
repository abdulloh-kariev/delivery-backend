const express = require("express")
const userRouter = express.Router()
const userController = require("../controller/userController")
const authMiddleware = require("../middlewares/authMiddleware")

userRouter.post("/register", userController.registerUser)

userRouter.post("/login", userController.loginUser)

userRouter.post("/")

userRouter.get("/profile/:id", userController.getProfile)

module.exports = userRouter