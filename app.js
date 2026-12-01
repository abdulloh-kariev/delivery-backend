const express = require("express")
require("dotenv").config()
const connectDB = require("./config/db")
const orderRouter = require("./routes/orderRoutes")
const courierRouter = require("./routes/courierRoutes")
const dns = require("dns");
const cors = require("cors");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express()

app.use(cors());
app.use(express.json())

connectDB()

app.use("/api", orderRouter)

app.use("/api", courierRouter)

app.listen(process.env.PORT || 3000, () => {
    console.log("Server ishga tushti!")
})