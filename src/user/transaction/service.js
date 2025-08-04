const Transaction = require('../../../models/transaction')
const User = require('../../../models/userModel')

module.exports = {
    createTransaction: async (sender_id, receiver_id, amount,  transaction_type) => {
        try {


     let sender, receiver;

    if (transaction_type === "TRANSFER") {
      sender = await User.findById(sender_id);

      receiver = await User.findById(receiver_id);

      if (!sender || !receiver) {
         throw new Error("Sender or receiver not found");
      }
        
       
      if (sender.balance < amount) {
         throw new Error("Insufficient balance");

      }

      sender.balance -= amount;
      receiver.balance += amount;

      await sender.save();
      await receiver.save();
    } else if (transaction_type === "DEPOSIT") {

      receiver = await User.findById(receiver_id);

      if (!receiver){
                 throw new Error("Receiver not found");

      }
        
      receiver.balance += amount;
      await receiver.save();

    } else if (transaction_type === "WITHDRAWAL") {
      sender = await User.findById(sender_id);

      if (!sender){
                 throw new Error("Sender not found");

      }
      if (sender.balance < amount)
      {
                 throw new Error("Low balance");

      }
      sender.balance -= amount;
      await sender.save();
    }


            const transaction = await new Transaction({
                sender_id,
                receiver_id,
                amount,
                transaction_type,
                status: "COMPLETED",
               completed_at: new Date(),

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