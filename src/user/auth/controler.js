const express=require('express')
const service = require("./service")


module.exports ={
    userSignup:async(req,res)=>{
        try{
            const {username,email,password} = req.body
            console.log(req.body)
            if(!username || !email || !password){
             return res.status(400).json({
                success:false,
                message:"All fields are required"
             })
            }

            const user = await service.userSignup(username,email,password)
           console.log(user)
            return res.status(200).json({
                success:true,
                message:" User signup ucessfully ",
                data:user
                
                
            })

        }catch(error){
            console.log(error)
            return res.status(500).json({
                success:false,
                message:("Failed to signup the user "),
                error:error.message
            })
            
        }
    },
    userLogin:async(req,res)=>{
        try{
            console.log("bbbbbb")
            console.log("Request body:", req.body);
        console.log("Request headers:", req.headers);
        
            const {email,password} = req.body;
            console.log(req.body)
            if(!email || !password){
                return res.status(400).json({
                    success:false,
                    message:"All fields are required"
                })
            }

            const logedinUser = await service.userLogin(email,password)

            return res.status(200).json({
                success:true,
                message:"Logged in successfully",
                // token:token
                data:logedinUser
                
            })

        }catch(error){
            console.log(error)
            return res.status(500).json({
                success:false,
                message:"Logged in failed",
                error:error.message
            })
        }
    },
    createUserByAdmin:async(req,re)=>{
        try{
            const {username,email}=req.body
        if(!username,email){
             return res.status(400).json({
                    success:false,
                    message:"All fields are required"
                }) 
        }

        const createUser = service.createUserByAdmin(username,email)
         return res.status(200).json({
                success:true,
                message:" User created successfully  ",
                data:createUser
                
                
            })

        }catch(error){
             console.log(error)
            return res.status(500).json({
                success:false,
                message:("Failed to signup the user "),
                error:error.message
            })
        }
        

    }
}