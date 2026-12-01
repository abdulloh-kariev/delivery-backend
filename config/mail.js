const nodemailer = require("nodemailer")
require("dotenv").config()

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "abdullohforclaude@gmail.com",
        pass: process.env.APP_PASSWORD
    }
})

module.exports = transporter