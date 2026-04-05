import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export const getGeminiResponse = async (prompt: string, context?: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const fullPrompt = context 
      ? `Context: ${context}\n\nUser Question: ${prompt}\n\nPlease provide a helpful, professional legal response in the context of UAE law. Note: This is for educational/demo purposes.`
      : prompt;
    
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my legal brain right now. Please try again later.";
  }
};
