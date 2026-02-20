const User = require('../models/user.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const existingUser = await User.findOne({ emailAddress: req.body.emailAddress });
    if (existingUser) {
      return error(res, 'Email already registered.', 400);
    }
    const user = new User(req.body);
    await user.save();
    const userResponse = await User.findById(user._id).select('-userPassword');
    return success(res, userResponse, 'User created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const users = await User.find().select('-userPassword').sort({ createdAt: -1 });
    return success(res, users);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-userPassword');
    if (!user) return error(res, 'User not found.', 404);
    return success(res, user);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-userPassword');
    if (!user) return error(res, 'User not found.', 404);
    return success(res, user, 'User updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return error(res, 'User not found.', 404);
    return success(res, null, 'User deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
