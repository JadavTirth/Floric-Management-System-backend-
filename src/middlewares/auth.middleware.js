const jwt = require('jsonwebtoken');
const config = require('../config/config');
const User = require('../models/user.model');
const { error } = require('../utils/response');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return error(res, 'Access denied. No token provided.', 401);
    }
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await User.findById(decoded.userId);
    if (!user) {
      return error(res, 'User not found.', 401);
    }
    req.user = user;
    req.token = token;
    next();
  } catch (err) {
    return error(res, 'Invalid token.', 401);
  }
};

module.exports = { auth };
