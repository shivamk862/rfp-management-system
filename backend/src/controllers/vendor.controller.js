const { Vendor } = require('../models');

exports.createVendor = async (req, res) => {
    try {
        const { name, email, category, phone } = req.body;
        const vendor = await Vendor.create({ name, email, category, phone });
        res.status(201).json(vendor);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create vendor' });
    }
};

exports.getAllVendors = async (req, res) => {
    try {
        const vendors = await Vendor.find();
        res.json(vendors);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch vendors' });
    }
};
