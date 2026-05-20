const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  PaymentNumber: { type: String, required: true, unique: true },
  AmountPaid: { type: Number, required: true },
  PaymentDate: { type: Date, required: true },
  Appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' }
});

module.exports = mongoose.model('Payment', paymentSchema);
