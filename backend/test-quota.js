import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function checkModel(modelName, useSearch) {
  try {
    const config = useSearch ? { tools: [{ googleSearch: {} }] } : {};
    const res = await ai.models.generateContent({
      model: modelName,
      contents: "hello",
      config
    });
    console.log(`[SUCCESS] ${modelName} (Search: ${useSearch})`);
  } catch(e) {
    console.log(`[FAILED] ${modelName} (Search: ${useSearch}) - ${e.status} ${e.message.substring(0, 100)}`);
  }
}

async function run() {
  await checkModel("gemini-flash-latest", false);
  await checkModel("gemini-flash-latest", true);
  await checkModel("gemini-2.5-flash", false);
  await checkModel("gemini-2.5-flash", true);
  await checkModel("gemini-2.0-flash", false);
  await checkModel("gemini-2.0-flash", true);
}
run();
