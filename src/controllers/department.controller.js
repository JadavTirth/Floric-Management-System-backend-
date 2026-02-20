const Department = require('../models/department.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const department = new Department(payload);
    await department.save();
    await department.populate('institute departmentCoordinator modifiedBy');
    return success(res, department, 'Department created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.institute) filter.institute = req.query.institute;
    const departments = await Department.find(filter)
      .populate('institute departmentCoordinator modifiedBy')
      .sort({ createdAt: -1 });
    return success(res, departments);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate(
      'institute departmentCoordinator modifiedBy'
    );
    if (!department) return error(res, 'Department not found.', 404);
    return success(res, department);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const department = await Department.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(
      'institute departmentCoordinator modifiedBy'
    );
    if (!department) return error(res, 'Department not found.', 404);
    return success(res, department, 'Department updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return error(res, 'Department not found.', 404);
    return success(res, null, 'Department deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
