const Joi = require('joi');

const createInstituteSchema = Joi.object({
  instituteName: Joi.string().required(),
  instituteImage: Joi.string().optional(),
  instituteDescription: Joi.string().optional(),
  instituteCoordinator: Joi.string().hex().length(24).optional(),
});

const updateInstituteSchema = Joi.object({
  instituteName: Joi.string().optional(),
  instituteImage: Joi.string().optional(),
  instituteDescription: Joi.string().optional(),
  instituteCoordinator: Joi.string().hex().length(24).optional(),
});

module.exports = { createInstituteSchema, updateInstituteSchema };
