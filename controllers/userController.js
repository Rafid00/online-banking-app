const User = require("../models/User");

function showProfile(req, res) {
   res.render("profile", {
      title: "My Profile",
      user: req.user,
   });
}

async function updateProfile(req, res) {
   try {
      const { address, phone } = req.body;

      const user = await User.findById(req.user._id);

      if (!user) {
         req.flash("error_msg", "User not found");
         return res.redirect("/dashboard");
      }

      user.address = address || "";
      user.phone = phone || "";

      await user.save();

      req.flash("success_msg", "Profile updated successfully");
      res.redirect("/profile");
   } catch (error) {
      req.flash("error_msg", "Could not update profile");
      res.redirect("/profile");
   }
}

module.exports = {
   showProfile,
   updateProfile,
};
