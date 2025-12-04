const { RFP } = require('../models');
const aiService = require('../services/ai.service');

exports.createRFP = async (req, res) => {
    try {
        const { rawText } = req.body;
        if (!rawText) {
            return res.status(400).json({ error: 'Raw text is required' });
        }

        // Generate structured data using AI
        const structuredJson = await aiService.generateRFPStructure(rawText);

        const rfp = await RFP.create({
            title: `RFP: ${rawText.substring(0, 30)}...`,
            rawInputText: rawText,
            structuredJson: structuredJson || {},
            status: 'DRAFT',
        });

        res.status(201).json(rfp);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create RFP' });
    }
};

exports.getAllRFPs = async (req, res) => {
    try {
        const rfps = await RFP.find().sort({ createdAt: -1 });
        res.json(rfps);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch RFPs' });
    }
};

exports.getRFPById = async (req, res) => {
    try {
        const { id } = req.params;
        const rfp = await RFP.findById(id).populate('vendors');
        // Proposals are not directly linked in RFP model array in my schema, but I can fetch them separately or if I added virtuals.
        // For now, let's just return the RFP and fetch proposals via proposal controller.

        if (!rfp) return res.status(404).json({ error: 'RFP not found' });
        res.json(rfp);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch RFP' });
    }
};
