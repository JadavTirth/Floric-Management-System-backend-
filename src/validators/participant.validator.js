const Joi = require('joi');

const createParticipantSchema = Joi.object({
  participantName: Joi.string().required(),
  participantEnrollmentNumber: Joi.string().optional(),
  participantInstituteName: Joi.string().optional(),
  participantCity: Joi.string().optional(),
  participantMobile: Joi.string().optional(),
  participantEmail: Joi.string().email().optional(),
  isGroupLeader: Joi.boolean().optional(),
  group: Joi.string().hex().length(24).required(),
});

const updateParticipantSchema = Joi.object({
  participantName: Joi.string().optional(),
  participantEnrollmentNumber: Joi.string().optional(),
  participantInstituteName: Joi.string().optional(),
  participantCity: Joi.string().optional(),
  participantMobile: Joi.string().optional(),
  participantEmail: Joi.string().email().optional(),
  isGroupLeader: Joi.boolean().optional(),
  group: Joi.string().hex().length(24).optional(),
});

module.exports = { createParticipantSchema, updateParticipantSchema };
