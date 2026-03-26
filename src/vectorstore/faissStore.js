import { FaissStore } from "@langchain/community/vectorstores/faiss";
import { embeddings } from "../config/embeddings.js";

export async function createVectorStore(docs) {
  console.log("   ➡️  Creating vector store...");
  return await FaissStore.fromDocuments(docs, embeddings);
}

export async function loadVectorStore() {
  return await FaissStore.load("./db", embeddings);
}