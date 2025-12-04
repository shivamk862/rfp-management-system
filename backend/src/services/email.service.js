const nodemailer = require('nodemailer');
const imaps = require('imap-simple');
const simpleParser = require('mailparser').simpleParser;
const { EmailLog } = require('../models');

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    async sendRFP(to, subject, htmlContent, rfpId) {
        try {
            const info = await this.transporter.sendMail({
                from: process.env.EMAIL_USER,
                to,
                subject,
                html: htmlContent,
            });

            await EmailLog.create({
                rfpId,
                fromAddress: process.env.EMAIL_USER,
                toAddress: to,
                subject,
                body: htmlContent,
                direction: 'OUTGOING',
            });

            console.log('Message sent: %s', info.messageId);
            return info;
        } catch (error) {
            console.error('Error sending email:', error);
            throw error;
        }
    }

    async fetchEmails(allowedSenders = []) {
        const config = {
            imap: {
                user: process.env.EMAIL_USER,
                password: process.env.EMAIL_PASS,
                host: process.env.IMAP_HOST,
                port: process.env.IMAP_PORT,
                tls: process.env.IMAP_TLS === 'true',
                tlsOptions: { rejectUnauthorized: false },
                authTimeout: 30000,
                connTimeout: 30000,
            },
        };

        try {
            console.log("Connecting to IMAP...");
            const connection = await imaps.connect(config);
            console.log("IMAP Connected. Opening INBOX...");
            await connection.openBox('INBOX');
            console.log("INBOX Opened. Searching for UNSEEN headers...");

            // 1. Search for UIDs and Headers first (Lightweight)
            // Optimization: Limit to emails from the last 24 hours
            const delay = 24 * 3600 * 1000;
            let yesterday = new Date();
            yesterday.setTime(Date.now() - delay);

            const searchCriteria = [
                'UNSEEN',
                ['SINCE', yesterday]
            ];

            const fetchOptions = {
                bodies: ['HEADER.FIELDS (FROM SUBJECT DATE)'],
                markSeen: false, // Don't mark seen yet
            };

            console.log("Executing search...");
            const messages = await connection.search(searchCriteria, fetchOptions);
            console.log(`Search complete. Found ${messages.length} UNSEEN messages.`);
            const emails = [];

            // 2. Process each message individually
            for (const item of messages) {
                try {
                    // Extract sender from header
                    const headerPart = item.parts.find(p => p.which !== '');
                    if (!headerPart || !headerPart.body || !headerPart.body.from) continue;

                    const fromHeader = headerPart.body.from[0]; // array of strings

                    // Extract email from "Name <email>" format
                    const emailMatch = fromHeader.match(/<(.+)>/);
                    const senderEmail = emailMatch ? emailMatch[1] : fromHeader;

                    console.log(`Checking email from: ${senderEmail}`);

                    // Check if sender is in allowed list
                    if (allowedSenders.length > 0 && !allowedSenders.includes(senderEmail)) {
                        console.log(`Skipping email from ${senderEmail} (not a vendor).`);
                        continue;
                    }

                    console.log(`Fetching body for email UID: ${item.attributes.uid}...`);

                    // Fetch the full body for this specific UID
                    // imap-simple uses .search() even for fetching specific messages by UID
                    const fullMessage = await connection.search([['UID', item.attributes.uid]], {
                        bodies: [''],
                        markSeen: true // Mark seen now
                    });

                    if (fullMessage && fullMessage.length > 0) {
                        const all = fullMessage[0].parts.find((part) => part.which === '');
                        const id = item.attributes.uid;
                        const idHeader = 'Imap-Id: ' + id + '\r\n';

                        console.log("Parsing email content...");
                        const mail = await simpleParser(idHeader + all.body);

                        emails.push({
                            from: mail.from.text,
                            subject: mail.subject,
                            body: mail.text,
                        });
                        console.log("Email parsed successfully.");
                    }
                } catch (err) {
                    console.error(`Failed to process email UID ${item.attributes.uid}:`, err);
                }
            }

            connection.end();
            console.log("IMAP Connection closed.");
            return emails;
        } catch (error) {
            console.error('Error fetching emails:', error);
            return []; // Return empty array on error to avoid crashing
        }
    }
}

module.exports = new EmailService();
