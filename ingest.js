import { ingest } from "./src/services/ingestService.js";

const files = [
  // "./data/kdtPHARMA.pdf",
  "./data/kdtPHARMA-1-500.pdf",
  // "./data/javascript_tutorial.pdf",
  // "./data/The_GALE_ENCYCLOPEDIA_of_MEDICINE_SECOND.pdf",
];

await ingest(files);