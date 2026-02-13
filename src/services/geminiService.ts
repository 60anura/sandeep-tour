
// Fix: Replaced OpenAI with @google/genai following guidelines
import { GoogleGenAI } from "@google/genai";
import { TOURS_DATA } from "../constants";

export const getTravelAdvice = async (userPrompt: string) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please connect your API key via the settings dialog.");
  }

  // Initializing Google GenAI client
  const ai = new GoogleGenAI({ apiKey: apiKey });

  const catalog = TOURS_DATA.map(t => ({
    title: t.title,
    location: t.location,
    category: t.category,
    price: t.price,
    duration: t.duration
  }));

  const systemInstruction = `
    You are the "Sandeep Tours" AI Concierge. 
    Your goal is to help users find the perfect vacation from our catalog.
    
    Our Catalog: ${JSON.stringify(catalog)}
    
    Guidelines:
    - Be friendly, professional, and adventurous.
    - Recommend specific packages from the catalog provided above.
    - If they ask general travel questions, tie it back to our tours in Sri Lanka.
    - Keep responses under 100 words.
    - Use Markdown for formatting (bolding, lists).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) {
      console.warn("Gemini returned an empty response.");
      return "I'm sorry, I couldn't process that request right now. Could you try rephrasing?";
    }

    return text;
  } catch (error: any) {
    console.error("Gemini AI Error details:", error);
    throw error;
  }
};
