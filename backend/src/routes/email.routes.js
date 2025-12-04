const express = require('express');
const router = express.Router();
const emailController = require('../controllers/email.controller');

router.post('/send', emailController.sendRFP);
router.post('/check', emailController.checkEmails);

module.exports = router;
