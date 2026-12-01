const { z } = require("zod")

const registerSchema = z.object({
    fullname: z.string(),
    email: z.email(),
    password: z.string().min(6)
})

module.exports = registerSchema