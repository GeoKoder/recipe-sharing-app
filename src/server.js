const express = require("express")
const cors = require("cors")
require("dotenv").config()

const userRoutes = require("./routes/users")
const recipeRoutes = require("./routes/recipes")

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/users", userRoutes)
// app.use("/api/recipes", recipeRoutes)

// Health Check
app.get("/", (req, res) => {
    res.json({
        message: "Recipe Sharing API",
        version: "1.0.0",
        endpoint: {
            users: "/api/users",
            recipes: "/api/recipes",
        },
    })
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})