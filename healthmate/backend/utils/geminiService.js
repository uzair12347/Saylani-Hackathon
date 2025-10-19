// utils/geminiService.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeReport = async (text) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent({
      // modern SDK signatures may vary; this is a basic example
      instructions: `Summarize the following medical report in simple English and Roman Urdu:\n\n${text}`,
    });
    // adapt to actual SDK response shape:
    return result?.output?.[0]?.content?.[0]?.text || result?.response?.text || "No summary returned";
  } catch (err) {
    console.error("Gemini error:", err);
    return "AI summary failed — please try again later.";
  }
};
