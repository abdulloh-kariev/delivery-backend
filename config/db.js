const mongoose = require("mongoose")
require("dotenv").config()

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL)

        console.log("Database ulandi!");
    } catch (error) {
        console.log("database ulanmadi!", error.message);
    }
}

module.exports = connectDB