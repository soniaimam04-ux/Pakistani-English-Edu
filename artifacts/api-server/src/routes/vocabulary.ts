import { Router, type IRouter } from "express";
import { CheckVocabularyQuizBody } from "@workspace/api-zod";
import { generateJson } from "../lib/gemini";

const router: IRouter = Router();

router.get("/vocabulary/daily", async (req, res): Promise<void> => {
  const category = typeof req.query.category === "string" ? req.query.category : "academic";
  const today = new Date().toISOString().split("T")[0];

  const prompt = `Generate 10 ${category} English vocabulary words for IELTS/TOEFL preparation. Today's date: ${today}.

Return a JSON object:
{
  "words": [
    {
      "word": "<word>",
      "definition": "<clear, concise definition>",
      "example": "<example sentence showing natural usage>",
      "part_of_speech": "<noun/verb/adjective/adverb>",
      "difficulty": "<easy/medium/hard>"
    }
  ],
  "date": "${today}"
}

Make them varied in difficulty and genuinely useful for academic English exams. Include a mix of parts of speech.`;

  const result = await generateJson<{
    words: Array<{
      word: string;
      definition: string;
      example: string;
      part_of_speech: string;
      difficulty: string;
    }>;
    date: string;
  }>(prompt);

  req.log.info({ count: result.words.length, category }, "Daily vocabulary fetched");
  res.json(result);
});

router.post("/vocabulary/quiz-check", async (req, res): Promise<void> => {
  const parsed = CheckVocabularyQuizBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { answers, words } = parsed.data;

  // Build a lookup map from the submitted words
  const wordMap = new Map(words.map((w) => [w.word, w.definition]));

  let score = 0;
  const results = answers.map((answer) => {
    const correctDefinition = wordMap.get(answer.word) ?? "";
    const correct = answer.selected_definition.trim().toLowerCase() === correctDefinition.trim().toLowerCase();
    if (correct) score++;
    return {
      word: answer.word,
      correct,
      correct_definition: correctDefinition,
    };
  });

  req.log.info({ score, total: answers.length }, "Vocabulary quiz checked");
  res.json({ score, total: answers.length, results });
});

export default router;
