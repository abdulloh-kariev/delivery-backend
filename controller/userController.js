const registerSchema = require("../validators/registerValidator")
const bcrypt = require("bcrypt")
const User = require("../model/User")
const loginSchema = require("../validators/loginValidator")
const generateToken = require("../utils/generateToken")
const otpStore = require("../utils/otpStore")
const transporter = require("../config/mail")
require("dotenv").config()

exports.registerUser = async (req, res) => {
    try {
        const validation = registerSchema.safeParse(req.body)

        if(!validation.success) {
            return res.status(400).json({ message: "Xammasini toliq toldiring!" })
        }

        const { fullname, email, password } = req.body

        const loginedUser = await User.findOne({ email })

        if(loginedUser) {
            return res.status(409).json({ message: "Bunaqa user bor!" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            fullname,
            email,
            password: hashedPassword
        })

        res.status(201).json({ message: "user muvafaqiyatli registratsiya dan otdi!" })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.loginUser = async (req, res) => {
    try {
        const validation = loginSchema.safeParse(req.body)

        if(!validation.success){
            return res.status(400).json({ message: "Xammasini toldiring!" })
        }

        const { email, password } = req.body

        const thatUser = await User.findOne({ email })

        if(!thatUser) {
            return res.status(404).json({ message: "bunaqa user login qimagan!" })
        }

        const rightPassword = bcrypt.compare(password, thatUser.password)
        
        if(!rightPassword) {
            return res.status(401).json({ message: "email yoki password notogri" })
        }

        const token = generateToken(thatUser)

        res.json({ message: "akkauntizga muvafaqiyatli kirdiz!", token })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password -otp -otpExpires")

        if(!user) {
            res.status(404).json({ message: "Bunaqa user yoq!" })
        }

        res.json(`Xush kelibsiz ${user.fullname}, sizning rolis ${user.role} va sizni emailis ${user.email}`)
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body

        if(!email) {
            return res.status(400).json({ message: "email majburiy!" })
        }

        const user = User.findOne({ email })

        if(!user) {
            return res.status(404).josn({ message: "User topilmadi!" })
        }

        const otp = Math.floor(100000 + Math.random() * 900000)
        user.otp = otp
        user.otpExpires = new Date(Date.now() + 5 * 60 * 1000)
        await user.save()

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "OTP kode",
            text: `sizning otp kodingiz ${otp}`
        })

        res.json({ message: "OTP yuborildi" })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body

        if(!email || !otp) {
            return res.status(400).json({ message: "otp va email majburiy!" })
        }

        const user = await User.findOne({ email })

        if(!user) {
            return res.status(404).json({ message: "User topilmadi!" })
        }

        if(!user.otp || user.otp !== String(otp)){
            return res.status(400).json({ message: "Notogri otp!" })
        }

        if(user.otpExpires < Date.now()){
            return res.status(400).json({ message: "otp muddati tugadi" })
        }

        user.isVerified = true
        user.otp = undefined
        user.otpExpires = undefined
        await user.save()

        res.json({ message: "email tasdiqlandi!" })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}