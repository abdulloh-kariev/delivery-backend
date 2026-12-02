const Order = require("../model/Order")
const Courier = require("../model/Courier")

exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("courier", "fullname phone")

        res.json(orders)
    } catch (error) {
        res.status(500).json({ message: "Server xato!" })
    }
}

exports.createOrder = async (req, res) => {
    try {
        const { customerName, address, price, courier } = req.body

        if(!customerName || !address || !price) {
            return res.status(400).json({ message: "Xamma narsani toldirish kerak!" })
        }

        if(courier) {
            const existingCourier = await Courier.findById(courier)
                
            if(!existingCourier) {
                return res.status(404).json({ message: "courier topilmadi!" })
            }
        }

        const order = await Order.create(req.body)

        res.status(201).json({ message: "order muvafaqiyatli yaratildi!" })
    } catch (error) {
        res.status(500).json({ message: "Server xato!" })
    }
}

exports.updateOrderById = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true })

        if(!order) {
            return res.status(404).json({ message: "Bunaqa order yoq!" })
        }

        res.json({ message: "order muvafaqiyatli yangilandi!" })
    } catch (error) {
        res.status(500).json({ message: "Server xato!" })
    }
}

exports.deleteOrderById = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id).populate("courier", "fullname phone")

        if(!order) {
            return res.status(404).json({ message: "Bunaqa order yoq!" })
        }

        res.json({ message: "order muvafaqiyatli ochirildi!" })
    } catch (error) {
        res.status(500).json({ message: "Server xato!" })
    }
}

exports.getStats = async (req, res) => {
    try {
        const stats = await Order.aggregate([
            { $group: {
                _id: "$status",
                count: { $sum: 1 }
            } }
        ])

        res.json(stats)
    } catch (error) {
        res.status(500).json({ message: "Server xato!" })
    }
}

exports.getOrderById = async (req,res) => {
    try {
        const order = await Order.findById(req.params.id)

        if(!order) {
            return res.status(404).json({ message: "Bunaqa order yoq!" })
        }

        res.json(order)
    } catch (error) {
        res.status(500).json({ message: "Server xato!" })
    }
}