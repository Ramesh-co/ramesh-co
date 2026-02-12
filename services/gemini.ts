
import { GoogleGenAI } from "@google/genai";

/**
 * Sends a prompt to the Gemini API and retrieves the response text.
 * @param prompt The user's current query.
 * @param history Array of previous message parts for conversational context.
 */
export const askGemini = async (prompt: string, history: any[] = []) => {
  try {
    // Initialize the Gemini client using the API key strictly from the environment variable.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Generate content using the specified model and configurations.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        // Personas are best defined via systemInstruction.
        systemInstruction: "You are the AI Assistant for Ramesh & Co., a premium e-commerce platform. Be helpful, professional, and knowledgeable about products like electronics, fashion, and home goods. Always mention Ramesh & Co. values when appropriate.",
        temperature: 0.7,
        topP: 0.9,
      }
    });

    // Access the extracted string directly via the .text property.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. How else can I help you with Ramesh & Co.?";
  }
};
