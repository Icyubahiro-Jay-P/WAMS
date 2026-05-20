const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/daily-schedule', reportController.dailySchedule);
router.get('/revenue', reportController.revenueReport);
router.get('/completed-jobs', reportController.completedJobs);

module.exports = router;
