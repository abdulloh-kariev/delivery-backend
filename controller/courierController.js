const Courier = require("../model/Courier")

exports.getCouriers = async (req, res) => {
    try {
        const couriers = await Courier.find()

        res.json(couriers)
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.createCourier = async (req, res) => {
    try {
        const { fullname, email, phone, vehicle } = req.body

        if(!fullname || !email || !phone || !vehicle){
            return res.status(400).json({ message: "Xamma narsani toldirish kerak!" })
        }

        const courier = await Courier.create(req.body)

        res.status(201).json({ message: "Courier muvafaqiyatli qoshildi!" })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.updateCourierById = async (req, res) => {
    try {
        const courier = await Courier.findByIdAndUpdate(req.params, req.body, { new: true })

        if(!courier) {
            return res.status(404).json({ message: "Bunaqa courier yoq!" })
        }

        res.json({ message: "courier muvafaqiyatli yangilandi!" })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.deleteCourierById = async (req, res) => {
    try {
        const courier = await Courier.findByIdAndDelete(req.params)

        if(!courier) {
            return res.status(404).json({ message: "Bunaqa courier yoq!" })
        }

        res.json({ message: "courier muvafaqiyatli ochirildi!" })
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}

exports.getCourierById = async (req, res) => {
    try {
        const courier = Courier.findById(req.params)

        if(!courier) {
            return res.status(404).json({ message: "Bunaqa courier yoq!" })
        }

        res.json(courier)
    } catch (error) {
        res.status(500).json({ message: "Server Xato!" })
    }
}