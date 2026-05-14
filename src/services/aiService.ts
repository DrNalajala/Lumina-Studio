import { GoogleGenAI } from "@google/genai";
import { Category, Style } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function enhancePrompt(prompt: string, category: Category, style: Style): Promise<string> {
  const enhancementPrompt = `
    You are an expert AI art prompt engineer. 
    Transform the user's idea into a highly detailed, professional text-to-image prompt.
    
    Category: ${category}
    Style: ${style}
    User Idea: ${prompt}
    
    Requirements:
    - Focus on cinematic lighting, 8k resolution, ultra-detailed textures.
    - Incorporate stylistic elements of ${style}.
    - Ensure it matches the theme of ${category}.
    - Use modifiers like "masterpiece", "vivid colors", "photorealistic", or specific art movement keywords.
    - Output ONLY the enhanced prompt string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: enhancementPrompt,
    });
    return response.text || `A beautiful ${style} ${category} wallpaper: ${prompt}`;
  } catch (error) {
    console.error("Failed to enhance prompt:", error);
    return `A beautiful ${style} ${category} wallpaper: ${prompt}, cinematic lighting, 8k, ultra-detailed.`;
  }
}

export async function generateQuote(category: Category, style: Style): Promise<string> {
  const quotePrompt = `
    Generate a short, inspiring, and cinematic quote for a wallpaper.
    The quote should be related to:
    Category: ${category}
    Art Style: ${style}
    
    Requirements:
    - Max 10 words.
    - No quotation marks.
    - Poetic and atmospheric.
    - Output ONLY the quote string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: quotePrompt,
    });
    return response.text?.trim() || "Embrace the beauty of the unknown.";
  } catch (error) {
    console.error("Failed to generate quote:", error);
    return "The universe is full of magic.";
  }
}
