
import { GoogleGenAI } from "@google/genai";
import { PlotRecord } from "../types";

export const geminiService = {
  analyzeLedger: async (records: PlotRecord[]) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const recordsText = records.map(r => 
      `Plot: ${r.plotNumber}, Customer: ${r.customerName}, Phone: ${r.customerPhone}, Status: ${r.status}`
    ).join('\n');

    const prompt = `
      As a Real Estate Data Analyst, analyze the following plot ledger data and provide:
      1. A high-level summary of plot allocations.
      2. Identification of any recurring customers or patterns.
      3. Strategic suggestions for inventory management.
      
      Ledger Data:
      ${recordsText || 'No records found.'}

      Keep the response professional, concise, and formatted in Markdown.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "No analysis could be generated.";
    } catch (error) {
      console.error("AI Analysis failed:", error);
      return "Unable to perform AI analysis at this time.";
    }
  }
};
