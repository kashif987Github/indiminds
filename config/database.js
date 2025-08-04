const mongoose = require('mongoose');
const dotenv= require('dotenv').config()

module.exports ={
    connectDB:async(req,res)=>{
   try{
    console.log(process.env.MONGO_URI)
   await mongoose.connect(process.env.MONGO_URI)
    console.log(" database connected successfully ")

   }catch(error){
    console.log("database connection failed ")
    console.log(error)
    process.exit(1)

   }
}

}


