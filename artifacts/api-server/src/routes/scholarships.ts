import { Router, type IRouter } from "express";
import { MatchScholarshipsBody } from "@workspace/api-zod";
import { generateJson } from "../lib/gemini";

const router: IRouter = Router();

router.post("/scholarships/match", async (req, res): Promise<void> => {
  const parsed = MatchScholarshipsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { field_of_study, gpa, ielts_score, toefl_score, preferred_country, financial_need } = parsed.data;

  const prompt = `You are a scholarship advisor. Match real scholarships for this student profile:

- Field of study: ${field_of_study}
- GPA: ${gpa}/4.0
- IELTS score: ${ielts_score ?? "not taken"}
- TOEFL score: ${toefl_score ?? "not taken"}
- Preferred country: ${preferred_country}
- Financial need: ${financial_need ? "yes" : "no"}

Return a JSON object with this structure:
{
  "scholarships": [
    {
      "name": "<real scholarship name>",
      "country": "<country>",
      "amount": "<funding amount, e.g. '$10,000/year' or 'Full tuition'>",
      "deadline": "<typical deadline, e.g. 'January 15' or 'Rolling'>",
      "eligibility_match": "<'high', 'medium', or 'low'>",
      "reasoning": "<one sentence explaining why this matches the student's profile>"
    }
  ]
}

Provide 6-8 real scholarships from various countries. Include well-known scholarships like Fulbright, Chevening, DAAD, Commonwealth, Gates Cambridge, Rhodes, Erasmus+, etc. where relevant. Set eligibility_match based on how well the student meets typical requirements.`;

  const result = await generateJson<{
    scholarships: Array<{
      name: string;
      country: string;
      amount: string;
      deadline: string;
      eligibility_match: "high" | "medium" | "low";
      reasoning: string;
    }>;
  }>(prompt);

  req.log.info({ count: result.scholarships.length }, "Scholarships matched");
  res.json(result);
});

export default router;
