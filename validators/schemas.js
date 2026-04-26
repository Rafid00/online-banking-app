const Joi = require("joi");

const registerSchema = Joi.object({
   userID: Joi.string().trim().max(100).required(),
   password: Joi.string().min(8).required(),
   confirmPassword: Joi.string().valid(Joi.ref("password")).required(),
   address: Joi.string().allow("").trim(),
   phone: Joi.string().allow("").trim(),
});

const loginSchema = Joi.object({
   userID: Joi.string().trim().required(),
   password: Joi.string().required(),
});

const accountSchema = Joi.object({
   accountType: Joi.string().valid("Savings", "Checking", "Business").required(),
});

const transactionSchema = Joi.object({
   transactionType: Joi.string().valid("Credit", "Debit").required(),
   amount: Joi.number().positive().required(),
   description: Joi.string().allow("").trim(),
   reference: Joi.string().allow("").trim(),
});

const transferSchema = Joi.object({
   destinationAccountId: Joi.string().required(),
   amount: Joi.number().positive().required(),
   description: Joi.string().allow("").trim(),
   reference: Joi.string().allow("").trim(),
});

const profileSchema = Joi.object({
   address: Joi.string().allow("").trim(),
   phone: Joi.string().allow("").trim(),
});

module.exports = {
   registerSchema,
   loginSchema,
   accountSchema,
   transactionSchema,
   transferSchema,
   profileSchema,
};
