const Participant = require('../models/participant.model');
const { success, error } = require('../utils/response');

const create = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const participant = new Participant(payload);
    await participant.save();
    await participant.populate('group modifiedBy');
    return success(res, participant, 'Participant registered', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.group) filter.group = req.query.group;
    const participants = await Participant.find(filter)
      .populate('group modifiedBy')
      .sort({ createdAt: -1 });
    return success(res, participants);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getById = async (req, res) => {
  try {
    const participant = await Participant.findById(req.params.id).populate('group modifiedBy');
    if (!participant) return error(res, 'Participant not found.', 404);
    return success(res, participant);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const update = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (req.user) payload.modifiedBy = req.user._id;
    const participant = await Participant.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(
      'group modifiedBy'
    );
    if (!participant) return error(res, 'Participant not found.', 404);
    return success(res, participant, 'Participant updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const remove = async (req, res) => {
  try {
    const participant = await Participant.findByIdAndDelete(req.params.id);
    if (!participant) return error(res, 'Participant not found.', 404);
    return success(res, null, 'Participant deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { create, getAll, getById, update, remove };
