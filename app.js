require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");

const configurePassport = require("./config/passport");
const authRoutes = require("./routes/authRoutes");
const accountRoutes = require("./routes/accountRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

configurePassport(passport);

mongoose
   .connect(process.env.MONGODB_URI)
   .then(() => {
      console.log("MongoDB connected");
   })
   .catch((error) => {
      console.log("MongoDB connection error:", error.message);
   });

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
   session({
      secret: process.env.SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
   }),
);

app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
   const successMessages = req.flash("success_msg");
   const errorMessages = [...req.flash("error"), ...req.flash("error_msg")];

   res.locals.currentUser = req.user || null;
   res.locals.success_msg = successMessages.length ? successMessages[0] : null;
   res.locals.error_msg = errorMessages.length ? errorMessages[0] : null;

   next();
});

app.use(authRoutes);
app.use(accountRoutes);
app.use(transactionRoutes);
app.use(userRoutes);
app.use(adminRoutes);

app.get("/", (req, res) => {
   res.render("home", { title: "Online Banking Website" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
   console.log(`Server running on http://localhost:${PORT}`);
});
