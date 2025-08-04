 const express=require('express')
const service = require("./service")
module.exports={
     createUserByAdmin:async(req,res)=>{
        try{
            console.log('req---',req.body)
            const {username,email}=req.body;
        if(!username ||!email){
             return res.status(400).json({
                    success:false,
                    message:"All fields are required"
                }) 
        }

        const createUser =await service.createUserByAdmin(username,email)
         return res.status(200).json({
                success:true,
                message:" User created successfully  ",
                data:createUser
                
                
            })

        }catch(error){
             console.log(error.message)
            return res.status(500).json({
                success:false,
                message:("Failed to create the user "),
                error:error.message
            })
        }
        

    },
    getUserById: async (req, res) => {
        try {
            const { id } = req.params
            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "User ID is required"
                })
            }

            const user = await service.getUserById(id)
            return res.status(200).json({
                success: true,
                message: "User fetched successfully",
                data: user
            })
        } catch (error) {
            console.log(error.message)
            return res.status(500).json({
                success: false,
                message: "Failed to fetch user",
                error: error.message
            })
        }
    },

    updateUser: async (req, res) => {
        try {
            const { id } = req.params
            const { username, email } = req.body

            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "User ID is required"
                })
            }

            if (!username && !email) {
                return res.status(400).json({
                    success: false,
                    message: " one field is required to update"
                })
            }

            const updatedUser = await service.updateUser(id, { username, email })
            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: updatedUser
            })
        } catch (error) {
            console.log(error.message)
            return res.status(500).json({
                success: false,
                message: "Failed to update user",
                error: error.message
            })
        }
    },

    deleteUser: async (req, res) => {
        try {
            const { id } = req.params
            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "User ID is required"
                })
            }

            const deletedUser = await service.deleteUser(id)
            return res.status(200).json({
                success: true,
                message: "User deleted successfully",
                data: deletedUser
            })
        } catch (error) {
            console.log(error.message)
            return res.status(500).json({
                success: false,
                message: "Failed to delete user",
                error: error.message
            })
        }
    }
}