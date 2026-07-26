import { Router, type IRouter } from "express";
import { GenerateQuestionsBody } from "@workspace/api-zod";
import { generateJson } from "../lib/gemini";

const router: IRouter = Router();

router.post("/questions/generate", async (req, res): Promise<void> => {
  const parsed = GenerateQuestionsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { exam_type, difficulty, question_type } = parsed.data;

  const questionTypeDesc =
    question_type === "vocabulary"
      ? "vocabulary definition/usage questions"
      : question_type === "grammar"
        ? "grammar and sentence structure questions"
        : "reading comprehension questions with a short passage";

  const prompt = `Generate 5 ${difficulty} ${exam_type} ${questionTypeDesc}.

Return a JSON object:
{
  "questions": [
    {
      "question": "<the question text, or passage + question for reading>",
      "options": ["<option A>", "<option B>", "<option C>", "<option D>"],
      "correct_answer": "<exact text of correct option>",
      "explanation": "<brief explanation of why this is correct>"
    }
  ]
}

Requirements:
- Each question must have exactly 4 options
- correct_answer must exactly match one of the options
- Difficulty: ${difficulty} (${difficulty === "easy" ? "basic, common words/structures" : difficulty === "medium" ? "intermediate, academic vocabulary" : "advanced, sophisticated academic English"})
- All questions should be appropriate for ${exam_type} exam preparation`;

  const result = await generateJson<{
    questions: Array<{
      question: string;
      options: string[];
      correct_answer: string;
      explanation: string;
    }>;
  }>(prompt);

  req.log.info({ count: result.questions.length, exam_type, difficulty, question_type }, "Questions generated");
  res.json(result);
});

export default router;
