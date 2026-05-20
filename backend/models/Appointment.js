const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  AppointmentID: { type: String, required: true, unique: true },
  CustomerName: { type: String, required: true },
  AppointmentDate: { type: Date, required: true },
  Status: { type: String, enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled'], default: 'Scheduled' },
  Service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
  Mechanic: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic' }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
