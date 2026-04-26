const express = require("express");
const transactionController = require("../controllers/transactionController");
const { ensureAuthenticated, ensureAccountOwner } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { transactionSchema, transferSchema } = require("../validators/schemas");

const router = express.Router();

router.get("/transactions", ensureAuthenticated, transactionController.listTransactions);

router.post(
   "/accounts/:id/transactions",
   ensureAuthenticated,
   ensureAccountOwner,
   validate(transactionSchema, (req) => `/accounts/${req.params.id}`),
   transactionController.createTransaction,
);

router.post(
   "/accounts/:id/transfer",
   ensureAuthenticated,
   ensureAccountOwner,
   validate(transferSchema, (req) => `/accounts/${req.params.id}`),
   transactionController.transferFunds,
);

module.exports = router;
