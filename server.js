const dotenv = require('dotenv').config()
const express = require('express')
const connectDb = require('./config/dbConnection')
const app = express()
const router = require('./routes/ticketRoute')

connectDb()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use('/api/tickets', router)

app.listen(PORT, ()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})

