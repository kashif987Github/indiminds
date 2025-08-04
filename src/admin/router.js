const express = require ('express')
const router = express.Router()
const adminAuth= require('./controller')



router.post('/createUser',adminAuth.createUserByAdmin)
router.get('/getUser/:id', adminAuth.getUserById)
router.put('/updateUser/:id', adminAuth.updateUser)
router.delete('/deleteUser/:id', adminAuth.deleteUser)

module.exports= router