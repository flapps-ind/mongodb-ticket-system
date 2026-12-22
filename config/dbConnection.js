const mongoose = require('mongoose')

const url = process.env.MONGODB_URI
const connectDb = async ()=>{
    const connect = await mongoose.connect(url)
    console.log('database connected: ', connect.connection.host)
}

module.exports = connectDb