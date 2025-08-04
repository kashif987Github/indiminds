const express = require('express')
const router =express.Router()
const {createTransaction,getTransactionById,deleteTransaction,updateTransaction}=require('./controler')

router.post('/createTransaction',createTransaction)
router.get('/gettransaction/:id',getTransactionById)
router.delete('/delete/:id',deleteTransaction)
router.put('/update/:id', updateTransaction);  


module.exports=router