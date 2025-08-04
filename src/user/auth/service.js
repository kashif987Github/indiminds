const express= require('express')
const User = require('../../../models/userModel')
const bcrypt = require('bcrypt')  // Added bcrypt import
const jwt=require('jsonwebtoken')
const { userLogin } = require('../controlers/userctrl')
const { findOne } = require('../../../models/transaction')

// const userSignup = require("../controlers/userctrl")
module.exports={
    userSignup:async(username,email,password)=>{
        try{


            const existingUser = await User.findOne({email:email})
            console.log("---------------")
            console.log(existingUser)
            if(existingUser){
                throw new Error("User already exists")  // Better error message
            }

            const salt = await bcrypt.genSalt(10)
            const hashedpassword = await bcrypt.hash(password,salt)

            const newUser = await User.create({
                username,
                email,
                password:hashedpassword

            })

            // await newUser.save()
                        return {newUser}


        }catch(error){
            console.log(error)
            throw error 
        }
    },

    userLogin:async(email,password)=>{
        const user = await User.findOne({email:email})
        if(!user){
            throw new Error("User not found ")
        }

   const validatepassword= await bcrypt.compare(password,user.password)

   if(!validatepassword){
    throw new Error("Invalied credential")
   }


   const token =jwt.sign({
    id:user._id,
    email:user.email,
    

   },process.env.SECRET_KEY,{expiresIn:'1h'})

console.log(token)
return {user,token}

    },
    createUserByAdmin:async(username,email)=>{
        const existingUser = await User.findOne({email:email})
         if(existingUser){
                throw new Error("User already exists")  // Better error message
            }

              const newUser = await User.create({
               username,
                email,
              

            })

    }

}