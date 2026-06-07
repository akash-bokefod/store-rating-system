import Joi from "joi";

export const storeSchema = Joi.object({
  name: Joi.string().min(20).max(60).required(),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),

  address: Joi.string().max(400).required(),

  owner_id: Joi.number().integer().required()
});