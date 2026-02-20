const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const config = require('../config/config');
const { success, error } = require('../utils/response');

const register = async (req, res) => {
  try {
    const existingUser = await User.findOne({ emailAddress: req.body.emailAddress });
    if (existingUser) {
      return error(res, 'Email already registered.', 400);
    }
    const user = new User(req.body);
    await user.save();
    const userResponse = user.toObject();
    delete userResponse.userPassword;
    const token = jwt.sign({ userId: user._id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
    return success(res, { user: userResponse, token }, 'Registration successful', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const login = async (req, res) => {
  try {
    const user = await User.findOne({ emailAddress: req.body.emailAddress });
    if (!user || !(await user.comparePassword(req.body.userPassword))) {
      return error(res, 'Invalid credentials.', 401);
    }
    const userResponse = user.toObject();
    delete userResponse.userPassword;
    const token = jwt.sign({ userId: user._id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
    return success(res, { user: userResponse, token }, 'Login successful');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-userPassword');
    if (!user) return error(res, 'User not found.', 404);
    return success(res, user);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { register, login, getProfile };
