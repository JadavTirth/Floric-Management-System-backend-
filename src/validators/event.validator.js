const Joi = require('joi');

const createEventSchema = Joi.object({
  eventName: Joi.string().required(),
  eventTagline: Joi.string().optional(),
  eventImage: Joi.string().optional(),
  eventDescription: Joi.string().optional(),
  groupMinParticipants: Joi.number().optional(),
  groupMaxParticipants: Joi.number().optional(),
  eventFees: Joi.number().optional(),
  eventFirstPrice: Joi.string().optional(),
  eventSecondPrice: Joi.string().optional(),
  eventThirdPrice: Joi.string().optional(),
  department: Joi.string().hex().length(24).required(),
  eventCoordinator: Joi.string().hex().length(24).optional(),
  eventMainStudentCoordinatorName: Joi.string().optional(),
  eventMainStudentCoordinatorPhone: Joi.string().optional(),
  eventMainStudentCoordinatorEmail: Joi.string().email().optional(),
  eventLocation: Joi.string().optional(),
  maxGroupsAllowed: Joi.number().optional(),
});

const updateEventSchema = Joi.object({
  eventName: Joi.string().optional(),
  eventTagline: Joi.string().optional(),
  eventImage: Joi.string().optional(),
  eventDescription: Joi.string().optional(),
  groupMinParticipants: Joi.number().optional(),
  groupMaxParticipants: Joi.number().optional(),
  eventFees: Joi.number().optional(),
  eventFirstPrice: Joi.string().optional(),
  eventSecondPrice: Joi.string().optional(),
  eventThirdPrice: Joi.string().optional(),
  department: Joi.string().hex().length(24).optional(),
  eventCoordinator: Joi.string().hex().length(24).optional(),
  eventMainStudentCoordinatorName: Joi.string().optional(),
  eventMainStudentCoordinatorPhone: Joi.string().optional(),
  eventMainStudentCoordinatorEmail: Joi.string().email().optional(),
  eventLocation: Joi.string().optional(),
  maxGroupsAllowed: Joi.number().optional(),
});

module.exports = { createEventSchema, updateEventSchema };
