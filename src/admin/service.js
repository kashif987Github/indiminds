const express= require('express')
const User = require('../../models/userModel')
   module.exports={
     createUserByAdmin:async(username,email)=>{
        try{
            const existingUser = await User.findOne({email:email})
         if(existingUser){
                throw new Error("User already exists")  
            }

              const newUser = await User.create({
               username,
                email,
               

            })
            // await newUser.save()
            return newUser

        }catch(error){
            console.log(error)
            throw error

        }

    },
    getUserById: async (id) => {
        try {
            const user = await User.findById(id)
            if (!user) {
                throw new Error("User not found")
            }
            return user
        } catch (error) {
            throw error
        }
    },

    updateUser: async (id, userData) => {
        try {
            const updatedUser = await User.findByIdAndUpdate(
                id,
                userData,
                { new: true }
            )
            if (!updatedUser) {
                throw new Error("User not found")
            }
            return updatedUser
        } catch (error) {
            throw error
        }
    },

    deleteUser: async (id) => {
        try {
            const deletedUser = await User.findByIdAndDelete(id)
            if (!deletedUser) {
                throw new Error("User not found")
            }
            return deletedUser
        } catch (error) {
            throw error
        }
    }
   }