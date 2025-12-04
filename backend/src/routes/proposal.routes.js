const express = require('express');
const router = express.Router();
const proposalController = require('../controllers/proposal.controller');

router.get('/:rfpId', proposalController.getProposalsByRFP);
router.get('/compare/:rfpId', proposalController.compareProposals);

module.exports = router;
