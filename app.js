const express = require('express')
require('dotenv').config()
const connectDB=require('./config/database.js')
const transaction=require('./src/user/transaction/router.js')

const app = express()

const PORT = process.env.PORT || 3000 // Added fallback port

connectDB.connectDB()
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use('/api',transaction)

// Basic route handler
app.use('/', (req, res) => {
    res.send('Server is running')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})