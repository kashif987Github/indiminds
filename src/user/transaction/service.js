const Transaction = require('../../../models/transaction')

module.exports = {
    createTransaction: async (sender_id, receiver_id, amount,  transaction_type) => {
        try {
            const transaction = await new Transaction({
                sender_id,
                receiver_id,
                amount,
                transaction_type,
            });
           
            await transaction.save();
            return transaction;
        } catch (error) {
            throw error;
        }
    },
    getTransactionById:async(id)=>{
       try{
         const fetchedtrans= await Transaction.findById(id)
        if(!fetchedtrans){
            throw new Error(" Transation is not find by this id ")
        }

        return fetchedtrans

       }catch(error){
            throw error;

       }
    },
    deleteTransaction:async(id)=>{
       try{
         const deltedtrans= await Transaction.findOneAndDelete(id)
        if(!deltedtrans){
            throw new Error(" Transction is not find to delte ")
        }
        return deltedtrans
       }catch(error){
        throw error
       }
    },

 updateTransaction: async (id, amount) => {
    try {
        console.log("hhhhhhhhhh---")
        const updatedTransaction = await Transaction.findByIdAndUpdate(
            id,
            { amount: amount },
            { new: true } 
        );
        
        if (!updatedTransaction) {
            throw new Error("Transaction not found");
        }
        console.log(updatedTransaction,"uuuuuuuuu")
        
        return updatedTransaction;
    } catch (error) {
        throw error;
    }
}
}