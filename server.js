require('dotenv').config()
const cors = require('cors');
const express = require('express')
const connectDb = require('./config/dbConnection')
const router = require('./routes/ticketRoute')
const errorHandler = require('./middleware/errorHandler')

const app = express()


const PORT = process.env.PORT || 3000

app.use(cors());
app.use(express.json())
app.use('/api/tickets', router)

//to handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    })
})

app.use(errorHandler)

const startServer = async () => {
    try {
        await connectDb()

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })

    } catch (err) {
        console.error("Database connection failed:", err.message)
        process.exit(1)
    }
}

startServer()
