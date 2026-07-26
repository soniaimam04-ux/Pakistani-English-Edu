import { Router, type IRouter } from "express";
import { GradeEssayBody } from "@workspace/api-zod";
import { generateJson } from "../lib/gemini";

const router: IRouter = Router();

router.post("/essay/grade", async (req, res): Promise<void> => {
  const parsed = GradeEssayBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { essay_text, exam_type } = parsed.data;

  const prompt = `You are an expert ${exam_type} examiner. Grade the following essay.

Essay:
"""
${essay_text}
"""

Return a JSON object with these exact fields:
{
  "overall_band": <number 1-9, one decimal place>,
  "task_response": <number 1-9, one decimal place>,
  "coherence": <number 1-9, one decimal place>,
  "lexical": <number 1-9, one decimal place>,
  "grammar": <number 1-9, one decimal place>,
  "strengths": [<2-3 specific strengths as strings>],
  "corrections": [<2-4 specific corrections/weaknesses as strings>],
  "tip": "<one actionable improvement tip>"
}

Base scores on official ${exam_type} band descriptors. Be precise and honest.`;

  const result = await generateJson<{
    overall_band: number;
    task_response: number;
    coherence: number;
    lexical: number;
    grammar: number;
    strengths: string[];
    corrections: string[];
    tip: string;
  }>(prompt);

  req.log.info({ overall_band: result.overall_band, exam_type }, "Essay graded");
  res.json(result);
});

export default router;
