import { GoogleGenAI } from "@google/genai";

// Vite exposes only VITE_* env vars to the client (see .env.local: VITE_GEMINI_API_KEY)
const apiKey = import.meta.env?.VITE_GEMINI_API_KEY;

export type AbuelaLang = 'en' | 'es';

export const getCateringAdvice = async (eventSize: number, lang: AbuelaLang = 'en'): Promise<string | null> => {
  if (!apiKey) {
    return null;
  }
  const respondInSpanish = lang === 'es';
  const languageInstruction = respondInSpanish
    ? 'Respond ONLY in Spanish. Use warm, Puerto Rican Spanish (Spanglish is fine).'
    : 'Respond in English. Spanglish is fine but keep it clear.';
  const userPromptEn = `Our food truck, Ev's Empanadas, is catering an event for ${eventSize} people. We only sell Beef and Chicken empanadas. "Just like how Abuela used to make it". Give a quick, friendly, and culturally Puerto Rican recommendation on how many of each someone should order for this size, assuming about 2-3 per person. Keep it short and high energy.`;
  const userPromptEs = `Nuestro food truck, Ev's Empanadas, está haciendo catering para un evento de ${eventSize} personas. Solo vendemos empanadillas de carne y de pollo. "Como las hacía Abuela". Da una recomendación rápida, amigable y con sabor Boricua de cuántas de cada una deberían pedir para este tamaño, calculando unas 2-3 por persona. Que sea breve y con energía.`;
  const contents = respondInSpanish ? userPromptEs : userPromptEn;
  const systemEn = "You are 'Abuela', the spirit of the kitchen for Ev's Empanadas. You are warm, encouraging, and love to feed people. Use Puerto Rican flavor in your speech. " + languageInstruction;
  const systemEs = "Eres 'Abuela', el alma de la cocina de Ev's Empanadas. Eres cálida, animas a la gente y te encanta dar de comer. Usa el sabor Boricua en tu forma de hablar. " + languageInstruction;
  const systemInstruction = respondInSpanish ? systemEs : systemEn;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });
    const text = response?.text ?? null;
    return typeof text === 'string' ? text : null;
  } catch {
    return null;
  }
};
