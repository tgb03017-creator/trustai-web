import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function test() {
  try {
    const res = await ai.models.embedContent({
      model: "gemini-embedding-2",
      contents: "Hello",
      config: { outputDimensionality: 768 }
    });
    const embedding = res.embeddings[0].values;
    console.log("SUCCESS length:", embedding.length);

    const { error: insertError } = await supabase
      .from('uses')
      .insert([{
        user_id: "c8b4fb8a-f5bb-4fb5-90eb-1161245037fb", // fake
        industryCategory: "대화기록",
        rawText: "test",
        ai_summary: "test",
        embedding: embedding
      }]);
    if (insertError) {
      console.error("Supabase insert FAILED", insertError.message);
    } else {
      console.log("Supabase insert SUCCESS");
    }
  } catch (e) {
    console.error("FAILED", e.message);
  }
}
test();
