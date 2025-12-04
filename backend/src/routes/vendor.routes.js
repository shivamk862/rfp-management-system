const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendor.controller');

router.post('/create', vendorController.createVendor);
router.get('/', vendorController.getAllVendors);

module.exports = router;
