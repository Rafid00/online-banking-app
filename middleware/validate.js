function validate(schema, redirectPath) {
   return (req, res, next) => {
      const { error, value } = schema.validate(req.body, {
         abortEarly: false,
         stripUnknown: true,
      });

      if (error) {
         const message = error.details.map((item) => item.message).join(", ");
         const redirectTo = typeof redirectPath === "function" ? redirectPath(req) : redirectPath;

         req.flash("error_msg", message);
         return res.redirect(redirectTo);
      }

      req.body = value;
      next();
   };
}

module.exports = validate;
