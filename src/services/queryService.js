import { loadVectorStore } from "../vectorstore/faissStore.js";
import { model } from "../config/gemini.js";

export async function askQuestion(query) {
  const vectorStore = await loadVectorStore();

  const results = await vectorStore.similaritySearch(query, 3);

  const context = results.map(r => r.pageContent).join("\n");

  const prompt = `
You are a medical assistant.

⚠️ Not a doctor. Always suggest consulting professionals.

Answer ONLY from context.

If you can give the answer then provide the page number that you are giving the answer from and also can be read for detailed answer.

Context:
${context}

Question:
${query}
`;

  const response = await model.generateContent(prompt);

  return response.response.text();
}