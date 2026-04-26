const express = require("express");
const adminController = require("../controllers/adminController");
const { ensureAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/admin", ensureAdmin, adminController.showAdminDashboard);
router.get("/admin/users", ensureAdmin, adminController.listUsers);
router.get("/admin/accounts", ensureAdmin, adminController.listAccounts);
router.get("/admin/transactions", ensureAdmin, adminController.listTransactions);

router.post("/admin/users/:id/toggle-status", ensureAdmin, adminController.toggleUserStatus);
router.post("/admin/accounts/:id/toggle-status", ensureAdmin, adminController.toggleAccountStatus);

module.exports = router;
