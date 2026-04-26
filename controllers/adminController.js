const User = require("../models/User");
const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

function showAdminDashboard(req, res) {
   res.render("admin/index", {
      title: "Admin Panel",
   });
}

async function listUsers(req, res) {
   try {
      const users = await User.find().sort({ createdAt: -1 });

      res.render("admin/users", {
         title: "All Users",
         users,
      });
   } catch (error) {
      req.flash("error_msg", "Could not load users");
      res.redirect("/admin");
   }
}

async function listAccounts(req, res) {
   try {
      const accounts = await Account.find().populate("createdBy").sort({ createdAt: -1 });

      res.render("admin/accounts", {
         title: "All Bank Accounts",
         accounts,
      });
   } catch (error) {
      req.flash("error_msg", "Could not load accounts");
      res.redirect("/admin");
   }
}

async function listTransactions(req, res) {
   try {
      const transactions = await Transaction.find()
         .populate("account")
         .populate("relatedAccount")
         .populate("createdBy")
         .sort({ createdAt: -1 });

      res.render("admin/transactions", {
         title: "All Transactions",
         transactions,
      });
   } catch (error) {
      req.flash("error_msg", "Could not load transactions");
      res.redirect("/admin");
   }
}

async function toggleUserStatus(req, res) {
   try {
      const user = await User.findById(req.params.id);

      if (!user) {
         req.flash("error_msg", "User not found");
         return res.redirect("/admin/users");
      }

      user.isActive = !user.isActive;
      await user.save();

      req.flash("success_msg", `User account is now ${user.isActive ? "Active" : "Inactive"}`);
      res.redirect("/admin/users");
   } catch (error) {
      req.flash("error_msg", "Could not update user status");
      res.redirect("/admin/users");
   }
}

async function toggleAccountStatus(req, res) {
   try {
      const account = await Account.findById(req.params.id);

      if (!account) {
         req.flash("error_msg", "Bank account not found");
         return res.redirect("/admin/accounts");
      }

      account.status = account.status === "Active" ? "Inactive" : "Active";
      await account.save();

      req.flash("success_msg", `Bank account is now ${account.status}`);
      res.redirect("/admin/accounts");
   } catch (error) {
      req.flash("error_msg", "Could not update bank account status");
      res.redirect("/admin/accounts");
   }
}

module.exports = {
   showAdminDashboard,
   listUsers,
   listAccounts,
   listTransactions,
   toggleUserStatus,
   toggleAccountStatus,
};
