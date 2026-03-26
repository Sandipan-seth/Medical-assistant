import { askQuestion } from "../services/queryService.js";

export async function handleQuery(req, res) {
  const { question } = req.body;

  const answer = await askQuestion(question);

  res.json({ answer });
}