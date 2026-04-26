const express = require("express");
const passport = require("passport");
const authController = require("../controllers/authController");
const validate = require("../middleware/validate");
const { registerSchema, loginSchema } = require("../validators/schemas");

const router = express.Router();

router.get("/register", authController.showRegister);
router.post("/register", validate(registerSchema, "/register"), authController.register);

router.get("/login", authController.showLogin);

router.post(
   "/login",
   validate(loginSchema, "/login"),
   passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
   }),
   (req, res) => {
      req.flash("success_msg", "Login successful");
      res.redirect("/dashboard");
   },
);

router.get("/logout", authController.logout);

module.exports = router;
