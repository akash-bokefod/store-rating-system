import Joi from "joi";

export const signupSchema = Joi.object({
  name: Joi.string().min(3).max(60).required(),

  email: Joi.string().email().required(),

  password: Joi.string()
    .min(8)
    .max(16)
    .pattern(new RegExp("(?=.*[A-Z])(?=.*[!@#$%^&*])"))
    .required()
    .messages({ "string.pattern.base":
        "Password must contain at least 1 uppercase letter and 1 special character"}),

  address: Joi.string().max(400).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const updatePasswordSchema = Joi.object({
  oldPassword: Joi.string()
    .required()
    .messages({
      "string.empty": "Old password is required",
      "any.required": "Old password is required",
    }),

  newPassword: Joi.string()
    .min(8)
    .max(16)
    .pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/)
    .required()
    .messages({
      "string.empty": "New password is required",
      "any.required": "New password is required",
      "string.min": "Password must be at least 8 characters",
      "string.max": "Password must not exceed 16 characters",
      "string.pattern.base":
        "Password must contain at least 1 uppercase letter and 1 special character",
    }),
});