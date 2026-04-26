const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
   {
      accountNumber: {
         type: String,
         required: true,
         unique: true,
      },
      accountType: {
         type: String,
         required: true,
         enum: ["Savings", "Checking", "Business"],
      },
      balance: {
         type: Number,
         default: 0,
      },
      status: {
         type: String,
         enum: ["Active", "Inactive"],
         default: "Active",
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

module.exports = mongoose.model("Account", accountSchema);
