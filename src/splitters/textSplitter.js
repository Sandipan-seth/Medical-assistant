import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

export async function splitText(text) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 5000,
    chunkOverlap: 1000,
  });

  return await splitter.createDocuments([text]);
}