import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
  try {
    const response = await ai.models.list();
    for await (const model of response) {
      if (model.name.includes("flash") || model.name.includes("lite")) {
        console.log(model.name);
      }
    }
  } catch (e) {
    console.error("List FAILED", e.message);
  }
}
test();
