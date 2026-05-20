const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema({
  MechanicID: { type: String, required: true, unique: true },
  Names: { type: String, required: true },
  Specialty: { type: String, required: true }
});

module.exports = mongoose.model('Mechanic', mechanicSchema);
