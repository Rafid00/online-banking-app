const bcrypt = require("bcrypt");
const User = require("../models/User");

function showRegister(req, res) {
   res.render("register", { title: "Register" });
}

function showLogin(req, res) {
   res.render("login", { title: "Login" });
}

async function register(req, res) {
   try {
      const { userID, password, address, phone } = req.body;

      const existingUser = await User.findOne({ userID });

      if (existingUser) {
         req.flash("error_msg", "This user ID is already registered");
         return res.redirect("/register");
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await User.create({
         userID,
         password: hashedPassword,
         address,
         phone,
      });

      req.flash("success_msg", "Registration successful. Please log in.");
      res.redirect("/login");
   } catch (error) {
      req.flash("error_msg", "Something went wrong while registering");
      res.redirect("/register");
   }
}

function logout(req, res, next) {
   req.logout((error) => {
      if (error) {
         return next(error);
      }

      req.flash("success_msg", "You have been logged out");
      res.redirect("/login");
   });
}

module.exports = {
   showRegister,
   showLogin,
   register,
   logout,
};
