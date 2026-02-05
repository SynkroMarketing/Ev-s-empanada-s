import { GoogleGenAI } from "@google/genai";

// Vite exposes only VITE_* env vars to the client (see .env.local: VITE_GEMINI_API_KEY)
const apiKey = import.meta.env?.VITE_GEMINI_API_KEY;

export const getCateringAdvice = async (eventSize: number): Promise<string | null> => {
  if (!apiKey) {
    return null;
  }
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `Our food truck, Ev's Empanadas, is catering an event for ${eventSize} people. We only sell Beef and Chicken empanadas. "Just like how Abuela used to make it". Give a quick, friendly, and culturally Puerto Rican recommendation on how many of each someone should order for this size, assuming about 2-3 per person. Keep it short and high energy.`,
      config: {
        systemInstruction: "You are 'Abuela', the spirit of the kitchen for Ev's Empanadas. You are warm, encouraging, and love to feed people. Use Puerto Rican flavor in your speech (Spanglish is great, but keep it clear).",
        temperature: 0.8,
      }
    });
    const text = response?.text ?? null;
    return typeof text === 'string' ? text : null;
  } catch {
    return null;
  }
};
