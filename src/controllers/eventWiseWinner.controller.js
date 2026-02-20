const EventWiseWinner = require('../models/eventWiseWinner.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const winner = new EventWiseWinner(payload);
    await winner.save();
    await winner.populate(['event', 'group', 'modifiedBy']);
    return success(res, winner, 'Winner recorded', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.event) filter.event = req.query.event;
    const winners = await EventWiseWinner.find(filter)
      .populate('event group modifiedBy')
      .sort({ sequence: 1 });
    return success(res, winners);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const winner = await EventWiseWinner.findById(req.params.id).populate('event group modifiedBy');
    if (!winner) return error(res, 'Winner record not found.', 404);
    return success(res, winner);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const winner = await EventWiseWinner.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(
      'event group modifiedBy'
    );
    if (!winner) return error(res, 'Winner record not found.', 404);
    return success(res, winner, 'Winner record updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const winner = await EventWiseWinner.findByIdAndDelete(req.params.id);
    if (!winner) return error(res, 'Winner record not found.', 404);
    return success(res, null, 'Winner record deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
