const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    departmentName: { type: String, required: true },
    departmentImage: { type: String },
    departmentDescription: { type: String },
    institute: { type: mongoose.Schema.Types.ObjectId, ref: 'Institute', required: true },
    departmentCoordinator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    modifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', departmentSchema);
