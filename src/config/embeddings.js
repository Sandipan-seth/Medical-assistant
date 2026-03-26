import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/hf_transformers";

export const embeddings = new HuggingFaceTransformersEmbeddings({
  model: "Xenova/paraphrase-MiniLM-L3-v2", // keep same BUT
  dtype: "q4",   // 🔥 THIS FIXES MEMORY
});