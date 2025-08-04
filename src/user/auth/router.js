const express = require ('express')
const router = express.Router()
const userAuth= require("./controler")


router.post('/signup',userAuth.userSignup)
router.post('/login',userAuth.userLogin)
 
module.exports= router