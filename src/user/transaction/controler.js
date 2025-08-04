const express = require('express')
const service = require("./service")

module.exports = {
    createTransaction: async (req, res) => {
        try {
            console.log('vvvvvvvvvv',req.body)
            const { sender_id, receiver_id, amount, transaction_type } = req.body;

            // if (!sender_id || !receiver_id || !amount || !transaction_type) {
            //     return res.status(400).json({
            //         success: false,
            //         message: "Missing required fields"
            //     });
            // }

            if (amount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Amount must be greater than 0"
                });
            }

            const transaction = await service.createTransaction(sender_id, receiver_id, amount, transaction_type);

            return res.status(201).json({
                success: true,
                message: "Transaction created successfully",
                data: transaction
            });

        } catch (error) {
            console.error("Error in createTransaction:", error);
            return res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },
    getTransactionById:async(req,res)=>{
        try{
            // console.log("mmmmmmmmm",req.params._id)
        const id=req.params.id
        if(!id){
            return res.status(401).json({
                success:false,
                message:"Id is required ",

            })
        }

        const fetchedtransaction = await service.getTransactionById(id)

        return res.status(200).json({
            success:true,
            message:"Transaction fetched by id successfully",
            data:fetchedtransaction
        })

        }catch(error){
             console.error("Error in fetching:", error);
            return res.status(500).json({
                success: false,
                message: "error in fetching transaction",
                error: error.message
            });

        }
    },
    deleteTransaction:async(req,res)=>{
      try{
          const id=req.params.id
         if(!id){
            return res.status(401).json({
                success:false,
                message:"Id is required ",

            })
        }
        const delte = await service.deleteTransaction(id)
          return res.status(200).json({
            success:true,
            message:"Transaction delted by id successfully",
         })

      }catch(error){
        console.error("Error in fetching:", error);
            return res.status(500).json({
                success: false,
                message: "error in fetching transaction",
                error: error.message
            });

      }
    },
   updateTransaction: async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Transaction ID is required"
            });
        }

        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Valid amount is required and must be greater than 0"
            });
        }

        const updatedTransaction = await service.updateTransaction(id, amount);
        
        return res.status(200).json({
            success: true,
            message: "Transaction amount updated successfully",
            data: updatedTransaction
        });

    } catch (error) {
        console.error("Error in updating transaction:", error);
        return res.status(500).json({
            success: false,
            message: "Error in updating transaction",
            error: error.message
        });
    }
}

}