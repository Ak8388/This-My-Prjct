
import { GoogleGenAI } from "@google/genai";

// Menginisialisasi sesuai pedoman: gunakan process.env.API_KEY secara langsung
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRomanticMessage = async (mood: string = 'romantis'): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Buatlah satu pesan singkat yang sangat ${mood} dan puitis dalam bahasa Indonesia untuk pasangan tercinta. Maksimal 20 kata.`,
      config: {
        temperature: 0.9,
      }
    });
    
    // Pastikan response.text benar-benar string sebelum dikembalikan
    const text = response.text;
    return typeof text === 'string' ? text : "Aku mencintaimu lebih dari kemarin.";
  } catch (error) {
    console.error("Error generating message:", error);
    return "Kehadiranmu adalah anugerah terindah dalam hidupku.";
  }
};
