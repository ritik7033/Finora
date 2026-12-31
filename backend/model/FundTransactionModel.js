const { model } = require("mongoose")

const  TransactionSchema  = require("../schema/FundTransactionSchema")

const TransactionModel =  model("Transaction_Activity",TransactionSchema)

module.exports = TransactionModel;