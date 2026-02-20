const Joi = require('joi');

const createUserSchema = Joi.object({
  userName: Joi.string().required(),
  emailAddress: Joi.string().email().required(),
  userPassword: Joi.string().min(6).required(),
  phoneNumber: Joi.string().optional(),
  isAdmin: Joi.boolean().optional(),
});

const updateUserSchema = Joi.object({
  userName: Joi.string().optional(),
  emailAddress: Joi.string().email().optional(),
  userPassword: Joi.string().min(6).optional(),
  phoneNumber: Joi.string().optional(),
  isAdmin: Joi.boolean().optional(),
});

module.exports = { createUserSchema, updateUserSchema };
