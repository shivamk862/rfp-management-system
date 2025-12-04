const express = require('express');
const router = express.Router();
const rfpController = require('../controllers/rfp.controller');

router.post('/create', rfpController.createRFP);
router.get('/', rfpController.getAllRFPs);
router.get('/:id', rfpController.getRFPById);

module.exports = router;
