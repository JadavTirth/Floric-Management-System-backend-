const express = require('express');
const Joi = require('joi');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { auth } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validation.middleware');

const registerSchema = Joi.object({
  userName: Joi.string().required(),
  emailAddress: Joi.string().email().required(),
  userPassword: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  emailAddress: Joi.string().email().required(),
  userPassword: Joi.string().required(),
});

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.get('/profile', auth, authController.getProfile);

module.exports = router;
