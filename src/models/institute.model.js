const mongoose = require('mongoose');

const instituteSchema = new mongoose.Schema(
  {
    instituteName: { type: String, required: true },
    instituteImage: { type: String },
    instituteDescription: { type: String },
    instituteCoordinator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    modifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Institute', instituteSchema);
