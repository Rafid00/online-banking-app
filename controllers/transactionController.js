const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

async function listTransactions(req, res) {
   try {
      const { search, account, type, amount, startDate, endDate } = req.query;

      const userAccounts = await Account.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
      const userAccountIds = userAccounts.map((accountItem) => accountItem._id);

      const filters = {
         createdBy: req.user._id,
         account: { $in: userAccountIds },
      };

      if (search && search.trim()) {
         filters.$or = [{ description: { $regex: search.trim(), $options: "i" } }, { reference: { $regex: search.trim(), $options: "i" } }];
      }

      if (type && type.trim()) {
         filters.transactionType = type.trim();
      }

      if (amount && amount.trim()) {
         const numericAmount = Number(amount);
         if (!isNaN(numericAmount) && numericAmount > 0) {
            filters.amount = numericAmount;
         }
      }

      if (startDate || endDate) {
         filters.createdAt = {};

         if (startDate) {
            filters.createdAt.$gte = new Date(startDate);
         }

         if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            filters.createdAt.$lte = end;
         }
      }

      if (account && account.trim()) {
         const matchingAccounts = await Account.find({
            createdBy: req.user._id,
            accountNumber: { $regex: account.trim(), $options: "i" },
         });

         const matchingAccountIds = matchingAccounts.map((accountItem) => accountItem._id);
         filters.account = { $in: matchingAccountIds };
      }

      const transactions = await Transaction.find(filters).populate("account").populate("relatedAccount").sort({ createdAt: -1 });

      res.render("transactions/index", {
         title: "My Transactions",
         transactions,
         userAccounts,
         query: {
            search: search || "",
            account: account || "",
            type: type || "",
            amount: amount || "",
            startDate: startDate || "",
            endDate: endDate || "",
         },
      });
   } catch (error) {
      req.flash("error_msg", "Could not load transactions");
      res.redirect("/dashboard");
   }
}

async function createTransaction(req, res) {
   try {
      const account = req.account;
      const { transactionType, amount, description, reference } = req.body;
      const numericAmount = Number(amount);

      if (account.status !== "Active") {
         req.flash("error_msg", "Transactions are only allowed on active accounts");
         return res.redirect(`/accounts/${account._id}`);
      }

      if (transactionType === "Debit" && account.balance < numericAmount) {
         req.flash("error_msg", "Insufficient balance for debit transaction");
         return res.redirect(`/accounts/${account._id}`);
      }

      if (transactionType === "Credit") {
         account.balance += numericAmount;
      } else {
         account.balance -= numericAmount;
      }

      await account.save();

      await Transaction.create({
         account: account._id,
         transactionType,
         amount: numericAmount,
         description,
         reference,
         createdBy: req.user._id,
      });

      req.flash("success_msg", `${transactionType} transaction completed successfully`);
      res.redirect(`/accounts/${account._id}`);
   } catch (error) {
      req.flash("error_msg", "Could not process transaction");
      res.redirect("/dashboard");
   }
}

async function transferFunds(req, res) {
   try {
      const sourceAccount = req.account;
      const { destinationAccountId, amount, description, reference } = req.body;
      const numericAmount = Number(amount);

      if (sourceAccount.status !== "Active") {
         req.flash("error_msg", "Source account must be active");
         return res.redirect(`/accounts/${sourceAccount._id}`);
      }

      const destinationAccount = await Account.findOne({
         _id: destinationAccountId,
         createdBy: req.user._id,
      });

      if (!destinationAccount) {
         req.flash("error_msg", "Destination account not found");
         return res.redirect(`/accounts/${sourceAccount._id}`);
      }

      if (destinationAccount._id.equals(sourceAccount._id)) {
         req.flash("error_msg", "You cannot transfer to the same account");
         return res.redirect(`/accounts/${sourceAccount._id}`);
      }

      if (destinationAccount.status !== "Active") {
         req.flash("error_msg", "Destination account must be active");
         return res.redirect(`/accounts/${sourceAccount._id}`);
      }

      if (sourceAccount.balance < numericAmount) {
         req.flash("error_msg", "Insufficient balance for transfer");
         return res.redirect(`/accounts/${sourceAccount._id}`);
      }

      sourceAccount.balance -= numericAmount;
      destinationAccount.balance += numericAmount;

      await sourceAccount.save();
      await destinationAccount.save();

      await Transaction.create({
         account: sourceAccount._id,
         relatedAccount: destinationAccount._id,
         transactionType: "Transfer Out",
         amount: numericAmount,
         description,
         reference,
         createdBy: req.user._id,
      });

      await Transaction.create({
         account: destinationAccount._id,
         relatedAccount: sourceAccount._id,
         transactionType: "Transfer In",
         amount: numericAmount,
         description,
         reference,
         createdBy: req.user._id,
      });

      req.flash("success_msg", "Transfer completed successfully");
      res.redirect(`/accounts/${sourceAccount._id}`);
   } catch (error) {
      req.flash("error_msg", "Could not complete transfer");
      res.redirect("/dashboard");
   }
}

module.exports = {
   listTransactions,
   createTransaction,
   transferFunds,
};
