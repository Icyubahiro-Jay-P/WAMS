const express = require('express');
const router = express.Router();
const mechanicController = require('../controllers/mechanicController');

router.post('/', mechanicController.createMechanic);
router.get('/', mechanicController.getMechanics);

module.exports = router;
