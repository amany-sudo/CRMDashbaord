
// This is a MOCK service to simulate calls to the Gemini API.
// In a real application, you would uncomment the @google/genai import and the API call logic.
// import { GoogleGenAI } from "@google/genai";

export interface AiInsight {
  id: string;
  type: 'alert' | 'info' | 'success';
  message: string;
  details: string;
}

const mockInsights: AiInsight[] = [
  { id: '1', type: 'alert', message: 'Sales down 20% this week in Downtown branch', details: 'Compared to the previous week, the Downtown branch saw a significant drop in foot traffic and sales volume. Investigate potential local events or operational issues.'},
  { id: '2', type: 'success', message: 'Addon "Oat Milk" usage +45%', details: 'The "Oat Milk" addon has seen a 45% increase in popularity across all branches, driven by the new marketing campaign. Consider stocking more.' },
  { id: '3', type: 'alert', message: 'E-commerce delivery delays increased by 15%', details: 'Average delivery time for online orders has increased. Review logistics with the primary delivery partner to identify bottlenecks.' },
  { id: '4', type: 'info', message: 'High-value customer segment shows increased activity', details: 'Customers with a lifetime value over $5000 have increased their purchase frequency by 10% this month.' },
];


export const getAiInsights = async (): Promise<AiInsight[]> => {
  console.log("Fetching AI insights...");

  // --- Real Gemini API Call (Example) ---
  /*
  try {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `Analyze the following sales data and provide actionable alerts and insights for a business owner. 
    Focus on significant deviations, trends, and opportunities. Format the output as a JSON array of objects, 
    where each object has "id", "type" ('alert', 'info', or 'success'), "message" (a short summary), and "details" (a longer explanation).
    
    Data: [YOUR_DATA_HERE]
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
          responseMimeType: "application/json",
      }
    });
    
    const insights = JSON.parse(response.text);
    return insights;

  } catch (error) {
    console.error("Error fetching insights from Gemini API:", error);
    return []; // Return empty on error
  }
  */

  // --- Mock Implementation ---
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("AI insights fetched.");
      resolve(mockInsights);
    }, 1500); // Simulate network delay
  });
};
