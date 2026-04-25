import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants.ts";
import { WebsiteCode } from "../types.ts";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateWebsite(prompt: string, theme: string): Promise<WebsiteCode> {
  const fullPrompt = `Task: Generate a website describing: "${prompt}". 
  Theme preference: ${theme}.
  
  Please provide the response in the required JSON format with keys "html", "css", and "js".`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: fullPrompt,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          html: { type: Type.STRING },
          css: { type: Type.STRING },
          js: { type: Type.STRING },
        },
        required: ["html", "css", "js"],
      },
    },
  });

  try {
    const data = JSON.parse(response.text);
    return data as WebsiteCode;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Invalid response format from AI");
  }
}
