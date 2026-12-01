const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: [ "pending", "on_the_way", "delivered", "canceled" ],
        default: "pending"
    },
    isPaid: {
        type: Boolean,
        default: false
    },
    courier: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Courier"
    }
})

module.exports = mongoose.model("Order", orderSchema)