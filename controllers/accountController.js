const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

async function generateAccountNumber() {
   let accountNumber = "";
   let existingAccount = null;

   do {
      accountNumber = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      existingAccount = await Account.findOne({ accountNumber });
   } while (existingAccount);

   return accountNumber;
}

async function showDashboard(req, res) {
   try {
      const accounts = await Account.find({ createdBy: req.user._id }).sort({ createdAt: -1 });

      res.render("dashboard", {
         title: "Dashboard",
         accounts,
      });
   } catch (error) {
      req.flash("error_msg", "Could not load dashboard");
      res.redirect("/");
   }
}

function showNewAccountForm(req, res) {
   res.render("accounts/new", {
      title: "Create Account",
   });
}

async function createAccount(req, res) {
   try {
      const { accountType } = req.body;

      const accountNumber = await generateAccountNumber();

      await Account.create({
         accountNumber,
         accountType,
         createdBy: req.user._id,
      });

      req.flash("success_msg", "Bank account created successfully");
      res.redirect("/dashboard");
   } catch (error) {
      req.flash("error_msg", "Could not create account");
      res.redirect("/accounts/new");
   }
}

async function showAccountDetails(req, res) {
   try {
      const transactions = await Transaction.find({
         account: req.account._id,
         createdBy: req.user._id,
      })
         .populate("relatedAccount")
         .sort({ createdAt: -1 });

      const otherAccounts = await Account.find({
         createdBy: req.user._id,
         _id: { $ne: req.account._id },
      }).sort({ createdAt: -1 });

      res.render("accounts/show", {
         title: "Account Details",
         account: req.account,
         transactions,
         otherAccounts,
      });
   } catch (error) {
      req.flash("error_msg", "Could not load account details");
      res.redirect("/dashboard");
   }
}

async function toggleAccountStatus(req, res) {
   try {
      const account = req.account;

      account.status = account.status === "Active" ? "Inactive" : "Active";
      await account.save();

      req.flash("success_msg", `Account is now ${account.status}`);
      res.redirect(`/accounts/${account._id}`);
   } catch (error) {
      req.flash("error_msg", "Could not update account status");
      res.redirect("/dashboard");
   }
}

module.exports = {
   showDashboard,
   showNewAccountForm,
   createAccount,
   showAccountDetails,
   toggleAccountStatus,
};
