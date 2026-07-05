import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-flash-latest", 
      contents: "What is the current KRW to USD exchange rate today? Tell me in exactly one sentence.",
      config: {
        tools: [{ googleSearch: {} }]
      }
    });
    console.log("Response:", response.text);
    console.log("Search chunks:", response.candidates?.[0]?.groundingMetadata?.groundingChunks?.length || 0);
  } catch (e) {
    console.error("FAILED", e.message);
  }
}
test();
