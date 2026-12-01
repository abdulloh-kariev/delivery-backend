const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization

    if(!authHeader) {
        return res.status(401).json({ message: "token shart!" })
    }

    try {
        const token = authHeader.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.thatUser = decoded
        next()
    } catch (error) {
        res.status(401).json({ message: "Token yoq yokki muddati tugsgsn!" })
    }
}

module.exports = authMiddleware