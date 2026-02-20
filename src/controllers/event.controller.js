const Event = require('../models/event.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const event = new Event(payload);
    await event.save();
    await event.populate('department eventCoordinator modifiedBy');
    return success(res, event, 'Event created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.department) filter.department = req.query.department;
    const events = await Event.find(filter)
      .populate('department eventCoordinator modifiedBy')
      .sort({ createdAt: -1 });
    return success(res, events);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('department eventCoordinator modifiedBy');
    if (!event) return error(res, 'Event not found.', 404);
    return success(res, event);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const event = await Event.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(
      'department eventCoordinator modifiedBy'
    );
    if (!event) return error(res, 'Event not found.', 404);
    return success(res, event, 'Event updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return error(res, 'Event not found.', 404);
    return success(res, null, 'Event deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
