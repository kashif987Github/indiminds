const Transaction = require('../../../models/transaction')

module.exports = {
    createTransaction: async (sender_id, receiver_id, amount,  transaction_type) => {
        try {
            const transaction = new Transaction({
                sender_id,
                receiver_id,
                amount,
                transaction_type,
            });
            // const transaction = new Transaction({
            //     sender_id: transactionData.sender_id,
            //     receiver_id: transactionData.receiver_id,
            //     amount: transactionData.amount,
            //     transaction_type: transactionData.transaction_type
            // });
            await transaction.save();
            return transaction;
        } catch (error) {
            throw error;
        }
    }
}