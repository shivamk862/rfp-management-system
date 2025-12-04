module.exports = {
    generateRFPStructurePrompt: (rawText) => `
    You are an expert procurement assistant. Your task is to extract structured data from the following natural language RFP description.
    
    Input Text: "${rawText}"
    
    Output must be a valid JSON object with the following schema:
    {
      "items": [
        { "name": "string", "quantity": number, "specs": "string" }
      ],
      "budget": number (or null if not specified),
      "delivery_time": "string",
      "warranty": "string",
      "payment_terms": "string",
      "additional_requirements": ["string"]
    }
    
    Do not include any markdown formatting outside the JSON. Return ONLY the JSON.
  `,

    parseVendorProposalPrompt: (emailBody) => `
    You are an expert data extraction AI. Parse the following vendor email response into a structured proposal.
    
    Email Body: "${emailBody}"
    
    Output must be a valid JSON object with the following schema:
    {
      "vendor_name": "string",
      "items": [
        { "name": "string", "price_per_unit": number, "total_price": number }
      ],
      "total_price": number,
      "delivery_time": "string",
      "warranty": "string",
      "payment_terms": "string",
      "validity_period": "string"
    }
    
    If a field is missing, use null. Return ONLY the JSON.
  `,

    generateComparisonPrompt: (rfp, proposals) => `
    You are a procurement expert. Compare the following proposals for the given RFP and recommend the best vendor.
    
    RFP Details: ${JSON.stringify(rfp)}
    
    Proposals: ${JSON.stringify(proposals)}
    
    Provide a detailed comparison in Markdown format.
    1. Create a comparison table.
    2. Analyze pros and cons of each vendor.
    3. Provide a final recommendation with a score (0-10) for each vendor.
    4. Justify the winner.
  `
};
