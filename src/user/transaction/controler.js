const express = require('express')
const service = require("./service")

module.exports = {
    createTransaction: async (req, res) => {
        try {
            const { sender_id, receiver_id, amount, transaction_type } = req.body;

            if (!sender_id || !receiver_id || !amount || !transaction_type) {
                return res.status(400).json({
                    success: false,
                    message: "Missing required fields"
                });
            }

            if (amount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Amount must be greater than 0"
                });
            }

            const transaction = await service.createTransaction(sender_id, receiver_id, amount,  transaction_type);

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
    }
}