const express = require("express");
const userController = require("../controllers/userController");
const { ensureAuthenticated } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { profileSchema } = require("../validators/schemas");

const router = express.Router();

router.get("/profile", ensureAuthenticated, userController.showProfile);
router.post("/profile", ensureAuthenticated, validate(profileSchema, "/profile"), userController.updateProfile);

module.exports = router;
