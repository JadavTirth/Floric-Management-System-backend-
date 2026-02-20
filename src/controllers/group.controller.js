const Group = require('../models/group.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const group = new Group(payload);
    await group.save();
    await group.populate('event modifiedBy');
    return success(res, group, 'Group created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.event) filter.event = req.query.event;
    const groups = await Group.find(filter).populate('event modifiedBy').sort({ createdAt: -1 });
    return success(res, groups);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id).populate('event modifiedBy');
    if (!group) return error(res, 'Group not found.', 404);
    return success(res, group);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const group = await Group.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(
      'event modifiedBy'
    );
    if (!group) return error(res, 'Group not found.', 404);
    return success(res, group, 'Group updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);
    if (!group) return error(res, 'Group not found.', 404);
    return success(res, null, 'Group deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
