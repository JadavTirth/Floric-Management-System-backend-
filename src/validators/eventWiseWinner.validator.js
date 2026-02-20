const Joi = require('joi');

const createEventWiseWinnerSchema = Joi.object({
  event: Joi.string().hex().length(24).required(),
  group: Joi.string().hex().length(24).required(),
  sequence: Joi.number().required(),
});

const updateEventWiseWinnerSchema = Joi.object({
  event: Joi.string().hex().length(24).optional(),
  group: Joi.string().hex().length(24).optional(),
  sequence: Joi.number().optional(),
});

module.exports = { createEventWiseWinnerSchema, updateEventWiseWinnerSchema };
