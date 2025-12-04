const { GoogleGenerativeAI } = require("@google/generative-ai");
const prompts = require('../utils/prompts');

class AIService {
    constructor() {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.warn("GEMINI_API_KEY is not set. AI features will not work.");
        } else {
            this.genAI = new GoogleGenerativeAI(apiKey);
            this.model = this.genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
        }
    }

    async generateRFPStructure(rawText) {
        if (!this.model) return null;
        try {
            const prompt = prompts.generateRFPStructurePrompt(rawText);
            const result = await this.model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            // Extract JSON from markdown code block if present
            const jsonString = text.replace(/```json\n|\n```/g, "").trim();
            return JSON.parse(jsonString);
        } catch (error) {
            console.error("Error generating RFP structure:", error);
            throw error;
        }
    }

    async parseVendorProposal(emailBody) {
        if (!this.model) return null;
        try {
            const prompt = prompts.parseVendorProposalPrompt(emailBody);
            const result = await this.model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            const jsonString = text.replace(/```json\n|\n```/g, "").trim();
            return JSON.parse(jsonString);
        } catch (error) {
            console.error("Error parsing vendor proposal:", error);
            throw error;
        }
    }

    async generateComparison(rfp, proposals) {
        if (!this.model) return null;
        try {
            const prompt = prompts.generateComparisonPrompt(rfp, proposals);
            const result = await this.model.generateContent(prompt);
            const response = result.response;
            return response.text();
        } catch (error) {
            console.error("Error generating comparison:", error);
            throw error;
        }
    }
}

module.exports = new AIService();
