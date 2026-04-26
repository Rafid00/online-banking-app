const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
   {
      userID: {
         type: String,
         required: true,
         unique: true,
         trim: true,
         maxlength: 100,
      },
      password: {
         type: String,
         required: true,
      },
      address: {
         type: String,
         trim: true,
         default: "",
      },
      phone: {
         type: String,
         trim: true,
         default: "",
      },
      isAdmin: {
         type: Boolean,
         default: false,
      },
      isActive: {
         type: Boolean,
         default: true,
      },
   },
   {
      timestamps: true,
   },
);

module.exports = mongoose.model("User", userSchema);
