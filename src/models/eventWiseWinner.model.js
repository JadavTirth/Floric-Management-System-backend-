const mongoose = require('mongoose');

const eventWiseWinnerSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
    sequence: { type: Number, required: true },
    modifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('EventWiseWinner', eventWiseWinnerSchema);
