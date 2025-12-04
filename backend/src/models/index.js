const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    name: String,
}, { timestamps: true });

const RFPSchema = new mongoose.Schema({
    title: { type: String, required: true },
    rawInputText: { type: String, required: true },
    structuredJson: { type: Object, default: {} },
    status: { type: String, enum: ['DRAFT', 'SENT', 'COMPLETED'], default: 'DRAFT' },
    vendors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' }],
}, { timestamps: true });

const VendorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    category: String,
    phone: String,
}, { timestamps: true });

const ProposalSchema = new mongoose.Schema({
    rfpId: { type: mongoose.Schema.Types.ObjectId, ref: 'RFP', required: true },
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
    structuredResponse: { type: Object, default: {} },
    totalPrice: Number,
    deliveryDays: Number,
    warranty: String,
    paymentTerms: String,
}, { timestamps: true });

const EmailLogSchema = new mongoose.Schema({
    rfpId: { type: mongoose.Schema.Types.ObjectId, ref: 'RFP' },
    fromAddress: String,
    toAddress: String,
    subject: String,
    body: String,
    direction: { type: String, enum: ['INCOMING', 'OUTGOING'] },
}, { timestamps: true });

module.exports = {
    User: mongoose.model('User', UserSchema),
    RFP: mongoose.model('RFP', RFPSchema),
    Vendor: mongoose.model('Vendor', VendorSchema),
    Proposal: mongoose.model('Proposal', ProposalSchema),
    EmailLog: mongoose.model('EmailLog', EmailLogSchema),
};
