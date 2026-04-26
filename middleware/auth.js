const Account = require("../models/Account");

function ensureAuthenticated(req, res, next) {
   if (req.isAuthenticated()) {
      return next();
   }

   req.flash("error_msg", "Please log in first");
   res.redirect("/login");
}

async function ensureAccountOwner(req, res, next) {
   try {
      const account = await Account.findById(req.params.id);

      if (!account) {
         req.flash("error_msg", "Account not found");
         return res.redirect("/dashboard");
      }

      if (!req.user._id.equals(account.createdBy)) {
         req.flash("error_msg", "You are not allowed to access that account");
         return res.redirect("/dashboard");
      }

      req.account = account;
      next();
   } catch (error) {
      req.flash("error_msg", "Invalid account request");
      res.redirect("/dashboard");
   }
}

function ensureAdmin(req, res, next) {
   if (!req.isAuthenticated()) {
      req.flash("error_msg", "Please log in first");
      return res.redirect("/login");
   }

   if (!req.user.isAdmin) {
      req.flash("error_msg", "Admin access only");
      return res.redirect("/dashboard");
   }

   next();
}

module.exports = {
   ensureAuthenticated,
   ensureAccountOwner,
   ensureAdmin,
};
