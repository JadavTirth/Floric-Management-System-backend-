const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    eventName: { type: String, required: true },
    eventTagline: { type: String },
    eventImage: { type: String },
    eventDescription: { type: String },
    groupMinParticipants: { type: Number },
    groupMaxParticipants: { type: Number },
    eventFees: { type: Number },
    eventFirstPrice: { type: String },
    eventSecondPrice: { type: String },
    eventThirdPrice: { type: String },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    eventCoordinator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    eventMainStudentCoordinatorName: { type: String },
    eventMainStudentCoordinatorPhone: { type: String },
    eventMainStudentCoordinatorEmail: { type: String },
    eventLocation: { type: String },
    maxGroupsAllowed: { type: Number },
    modifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
