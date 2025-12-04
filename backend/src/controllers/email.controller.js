const emailService = require('../services/email.service');
const aiService = require('../services/ai.service');
const { RFP, Vendor, Proposal, EmailLog } = require('../models');

exports.sendRFP = async (req, res) => {
    try {
        const { rfpId, vendorIds } = req.body;
        const rfp = await RFP.findById(rfpId);
        const vendors = await Vendor.find({ _id: { $in: vendorIds } });

        if (!rfp || vendors.length === 0) {
            return res.status(400).json({ error: 'Invalid RFP or Vendors' });
        }

        const htmlContent = `
      <h1>Request for Proposal: ${rfp.title}</h1>
      <p>Dear Vendor,</p>
      <p>We are inviting you to submit a proposal for the following requirements:</p>
      <pre>${JSON.stringify(rfp.structuredJson, null, 2)}</pre>
      <p>Please reply to this email with your proposal.</p>
    `;

        for (const vendor of vendors) {
            await emailService.sendRFP(vendor.email, `RFP: ${rfp.title}`, htmlContent, rfp.id);
            // Link vendor to RFP
            if (!rfp.vendors.includes(vendor._id)) {
                rfp.vendors.push(vendor._id);
            }
        }
        await rfp.save();

        await RFP.findByIdAndUpdate(rfpId, { status: 'SENT' });

        res.json({ message: 'RFPs sent successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to send RFPs' });
    }
};

exports.checkEmails = async (req, res) => {
    try {
        const vendors = await Vendor.find({});
        const vendorEmails = vendors.map(v => v.email);
        const emails = await emailService.fetchEmails(vendorEmails);
        const newProposals = [];

        for (const email of emails) {
            console.log('Processing email from:', email.from);

            // Extract email address from "Name <email@domain.com>" format
            const emailMatch = email.from.match(/<(.+)>/);
            const senderEmail = emailMatch ? emailMatch[1] : email.from;

            console.log('Extracted sender email:', senderEmail);

            // Logic to match email to RFP and Vendor
            const vendor = await Vendor.findOne({ email: senderEmail });

            if (vendor) {
                console.log('Found vendor:', vendor.name);
                // Parse proposal using AI
                const structuredProposal = await aiService.parseVendorProposal(email.body);
                console.log('Parsed proposal:', structuredProposal);

                // Find RFP (this logic needs to be robust, maybe using a reference ID in subject)
                const rfp = await RFP.findOne({ status: 'SENT' }).sort({ updatedAt: -1 });

                if (rfp && structuredProposal) {
                    const proposal = await Proposal.create({
                        rfpId: rfp._id,
                        vendorId: vendor._id,
                        structuredResponse: structuredProposal,
                        totalPrice: structuredProposal.total_price || 0,
                        deliveryDays: parseInt(structuredProposal.delivery_time) || 0,
                        warranty: structuredProposal.warranty,
                        paymentTerms: structuredProposal.payment_terms,
                    });
                    newProposals.push(proposal);

                    // Log incoming email
                    await EmailLog.create({
                        rfpId: rfp._id,
                        fromAddress: email.from,
                        toAddress: process.env.EMAIL_USER,
                        subject: email.subject,
                        body: email.body,
                        direction: 'INCOMING',
                    });
                } else {
                    console.log('RFP or structured proposal missing');
                }
            } else {
                console.log('Vendor not found for email:', senderEmail);
            }
        }

        res.json({ message: 'Emails checked', newProposals });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to check emails' });
    }
};
