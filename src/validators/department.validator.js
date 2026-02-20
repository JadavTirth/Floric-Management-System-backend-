const Joi = require('joi');

const createDepartmentSchema = Joi.object({
  departmentName: Joi.string().required(),
  departmentImage: Joi.string().optional(),
  departmentDescription: Joi.string().optional(),
  institute: Joi.string().hex().length(24).required(),
  departmentCoordinator: Joi.string().hex().length(24).optional(),
});

const updateDepartmentSchema = Joi.object({
  departmentName: Joi.string().optional(),
  departmentImage: Joi.string().optional(),
  departmentDescription: Joi.string().optional(),
  institute: Joi.string().hex().length(24).optional(),
  departmentCoordinator: Joi.string().hex().length(24).optional(),
});

module.exports = { createDepartmentSchema, updateDepartmentSchema };
