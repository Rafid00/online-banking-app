const express = require("express");
const accountController = require("../controllers/accountController");
const { ensureAuthenticated, ensureAccountOwner } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { accountSchema } = require("../validators/schemas");

const router = express.Router();

router.get("/dashboard", ensureAuthenticated, accountController.showDashboard);
router.get("/accounts/new", ensureAuthenticated, accountController.showNewAccountForm);
router.post("/accounts", ensureAuthenticated, validate(accountSchema, "/accounts/new"), accountController.createAccount);

router.get("/accounts/:id", ensureAuthenticated, ensureAccountOwner, accountController.showAccountDetails);

router.post("/accounts/:id/toggle-status", ensureAuthenticated, ensureAccountOwner, accountController.toggleAccountStatus);

module.exports = router;
