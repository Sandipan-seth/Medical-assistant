import dotenv from "dotenv";
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const systemInstruction = `
    You are a medical assistant.

⚠️ Not a doctor. Always suggest consulting professionals.

Answer ONLY from context.

If you can give the answer then provide the page number that you are giving the answer from and also can be read for detailed answer. 
  `

export const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: systemInstruction
});