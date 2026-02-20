const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema(
  {
    participantName: { type: String, required: true },
    participantEnrollmentNumber: { type: String },
    participantInstituteName: { type: String },
    participantCity: { type: String },
    participantMobile: { type: String },
    participantEmail: { type: String },
    isGroupLeader: { type: Boolean, default: false },
    group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
    modifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Participant', participantSchema);
