const Institute = require('../models/institute.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const institute = new Institute(payload);
    await institute.save();
    await institute.populate('instituteCoordinator modifiedBy');
    return success(res, institute, 'Institute created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const institutes = await Institute.find()
      .populate('instituteCoordinator modifiedBy')
      .sort({ createdAt: -1 });
    return success(res, institutes);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const institute = await Institute.findById(req.params.id).populate('instituteCoordinator modifiedBy');
    if (!institute) return error(res, 'Institute not found.', 404);
    return success(res, institute);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const institute = await Institute.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(
      'instituteCoordinator modifiedBy'
    );
    if (!institute) return error(res, 'Institute not found.', 404);
    return success(res, institute, 'Institute updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const institute = await Institute.findByIdAndDelete(req.params.id);
    if (!institute) return error(res, 'Institute not found.', 404);
    return success(res, null, 'Institute deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
