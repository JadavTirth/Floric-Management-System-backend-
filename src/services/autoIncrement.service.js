const Counter = require('../models/counter.model');

const getNextSequence = async (name, prefix = '') => {
  const counter = await Counter.findOneAndUpdate(
    { name },
    { $inc: { value: 1 } },
    { new: true, upsert: true }
  );
  return `${prefix}${String(counter.value).padStart(5, '0')}`;
};

module.exports = { getNextSequence };
