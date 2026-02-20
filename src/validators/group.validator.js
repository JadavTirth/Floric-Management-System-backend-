const Joi = require('joi');

const createGroupSchema = Joi.object({
  groupName: Joi.string().required(),
  event: Joi.string().hex().length(24).required(),
  isPaymentDone: Joi.boolean().optional(),
  isPresent: Joi.boolean().optional(),
});

const updateGroupSchema = Joi.object({
  groupName: Joi.string().optional(),
  isPaymentDone: Joi.boolean().optional(),
  isPresent: Joi.boolean().optional(),
});

module.exports = { createGroupSchema, updateGroupSchema };
