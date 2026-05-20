const Appointment = require('../models/Appointment');
const Payment = require('../models/Payment');

exports.dailySchedule = async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

    const appointments = await Appointment.find({
      AppointmentDate: { $gte: startOfDay, $lte: endOfDay }
    }).populate('Service').populate('Mechanic').sort({ AppointmentDate: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.revenueReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const filter = {};
    if (startDate && endDate) {
      filter.PaymentDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const payments = await Payment.find(filter)
      .populate({ path: 'Appointment', populate: { path: 'Service' } })
      .sort({ PaymentDate: -1 });

    const totalRevenue = payments.reduce((sum, p) => sum + p.AmountPaid, 0);

    res.json({ payments, totalRevenue, count: payments.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.completedJobs = async (req, res) => {
  try {
    const jobs = await Appointment.find({ Status: 'Completed' })
      .populate('Service')
      .populate('Mechanic')
      .sort({ AppointmentDate: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
