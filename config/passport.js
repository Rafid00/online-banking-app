const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

function configurePassport(passport) {
   passport.use(
      new LocalStrategy(
         {
            usernameField: "userID",
            passwordField: "password",
         },
         async (userID, password, done) => {
            try {
               const user = await User.findOne({ userID });

               if (!user) {
                  return done(null, false, { message: "Invalid user ID or password" });
               }

               if (!user.isActive) {
                  return done(null, false, { message: "Your account is inactive" });
               }

               const isMatch = await bcrypt.compare(password, user.password);

               if (!isMatch) {
                  return done(null, false, { message: "Invalid user ID or password" });
               }

               return done(null, user);
            } catch (error) {
               return done(error);
            }
         },
      ),
   );

   passport.serializeUser((user, done) => {
      done(null, user.id);
   });

   passport.deserializeUser(async (id, done) => {
      try {
         const user = await User.findById(id);
         done(null, user);
      } catch (error) {
         done(error);
      }
   });
}

module.exports = configurePassport;
