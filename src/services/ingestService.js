import { loadPDF } from "../loaders/pdfLoader.js";
import { splitText } from "../splitters/textSplitter.js";
import { createVectorStore } from "../vectorstore/faissStore.js";

export async function ingest(files) {
  let allDocs = [];

  for (const file of files) {
    console.log("📄 Processing:", file);
    const text = await loadPDF(file);
    const docs = await splitText(text);

    docs.forEach(doc => {
      doc.metadata = { source: file };
    });

    console.log(`   ➡️  Split into ${docs.length} chunks`);

    allDocs.push(...docs);
  }

  const vectorStore = await createVectorStore(allDocs);
  console.log(`   ➡️  Created vector store with ${vectorStore.index.ntotal} vectors`); 
  await vectorStore.save("./db");

  console.log("✅ Ingestion complete");
}