const express = require('express')
const router =express.Router()
const {createTransaction}=require('./controler')

router.post('/createTransaction',createTransaction)


module.exports=router