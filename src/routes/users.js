const express = require("express")
const prisma = require("../lib/prisma")

const router = express.Router()

// Register a new user
router.post("/", async (req, res) => {
    try {
        const { name, email, bio } = req.body

        if (!name || !email) {
            return res.status(400).json({ error: "Name and email are required." })
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return res.status(409).json({ error: "A user with this email already exists" })
        }

        const user =  await prisma.user.create({
            data: { name, email, bio },
        })

        res.status(201).json(user)
    } catch (error) {
        console.error("Error creating user:", error)
        res.status(500).json({ error: "Failed to create user." })
    }
})
module.exports = router