const { Proposal, RFP } = require('../models');
const aiService = require('../services/ai.service');

exports.getProposalsByRFP = async (req, res) => {
    try {
        const { rfpId } = req.params;
        const proposals = await Proposal.find({ rfpId }).populate('vendorId');
        res.json(proposals);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch proposals' });
    }
};

exports.compareProposals = async (req, res) => {
    try {
        const { rfpId } = req.params;
        const rfp = await RFP.findById(rfpId);
        const proposals = await Proposal.find({ rfpId }).populate('vendorId');

        if (!rfp || proposals.length === 0) {
            return res.status(400).json({ error: 'RFP not found or no proposals to compare' });
        }

        // Transform proposals for AI to include vendor names
        const proposalsForAI = proposals.map(p => ({
            vendor: p.vendorId.name,
            ...p.toObject()
        }));

        const comparison = await aiService.generateComparison(rfp, proposalsForAI);
        res.json({ comparison });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to generate comparison' });
    }
};
