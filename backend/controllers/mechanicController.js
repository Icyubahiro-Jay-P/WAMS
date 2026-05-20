const Mechanic = require('../models/Mechanic');

exports.createMechanic = async (req, res) => {
  try {
    const mechanic = new Mechanic(req.body);
    await mechanic.save();
    res.status(201).json(mechanic);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getMechanics = async (req, res) => {
  try {
    const mechanics = await Mechanic.find();
    res.json(mechanics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
