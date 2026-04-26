const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
   {
      account: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Account",
         required: true,
      },
      relatedAccount: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Account",
         default: null,
      },
      transactionType: {
         type: String,
         required: true,
         enum: ["Credit", "Debit", "Transfer In", "Transfer Out"],
      },
      amount: {
         type: Number,
         required: true,
         min: 0.01,
      },
      description: {
         type: String,
         trim: true,
         default: "",
      },
      reference: {
         type: String,
         trim: true,
         default: "",
      },
      createdBy: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true,
      },
   },
   {
      timestamps: true,
   },
);

module.exports = mongoose.model("Transaction", transactionSchema);
