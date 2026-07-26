import { Router, type IRouter } from "express";
import { desc, sql } from "drizzle-orm";
import { db, essayResultsTable, quizResultsTable } from "@workspace/db";
import { SaveEssayResultBody, SaveQuizResultBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/progress/essay-result", async (req, res): Promise<void> => {
  const parsed = SaveEssayResultBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .insert(essayResultsTable)
    .values({
      examType: parsed.data.exam_type,
      overallBand: parsed.data.overall_band,
      taskResponseBand: parsed.data.task_response_band,
      coherenceBand: parsed.data.coherence_band,
      lexicalBand: parsed.data.lexical_band,
      grammarBand: parsed.data.grammar_band,
    })
    .returning();

  req.log.info({ id: row.id, overall_band: row.overallBand }, "Essay result saved");
  res.status(201).json({
    id: row.id,
    exam_type: row.examType,
    overall_band: row.overallBand,
    task_response_band: row.taskResponseBand,
    coherence_band: row.coherenceBand,
    lexical_band: row.lexicalBand,
    grammar_band: row.grammarBand,
    created_at: row.createdAt,
  });
});

router.post("/progress/quiz-result", async (req, res): Promise<void> => {
  const parsed = SaveQuizResultBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .insert(quizResultsTable)
    .values({
      examType: parsed.data.exam_type,
      difficulty: parsed.data.difficulty,
      questionType: parsed.data.question_type,
      score: parsed.data.score,
      totalQuestions: parsed.data.total_questions,
    })
    .returning();

  req.log.info({ id: row.id, score: row.score }, "Quiz result saved");
  res.status(201).json({
    id: row.id,
    exam_type: row.examType,
    difficulty: row.difficulty,
    question_type: row.questionType,
    score: row.score,
    total_questions: row.totalQuestions,
    created_at: row.createdAt,
  });
});

router.get("/progress/summary", async (req, res): Promise<void> => {
  // Essay stats
  const essayRows = await db
    .select()
    .from(essayResultsTable)
    .orderBy(desc(essayResultsTable.createdAt))
    .limit(30);

  const essayCount = essayRows.length;
  const avgBand =
    essayCount > 0
      ? Math.round((essayRows.reduce((sum, r) => sum + r.overallBand, 0) / essayCount) * 10) / 10
      : 0;

  const recentEssays = essayRows.slice(0, 10).reverse().map((r) => ({
    date: r.createdAt.toISOString().split("T")[0],
    band: r.overallBand,
  }));

  // Quiz stats
  const quizRows = await db
    .select()
    .from(quizResultsTable)
    .orderBy(desc(quizResultsTable.createdAt))
    .limit(30);

  const quizCount = quizRows.length;
  const avgQuizScore =
    quizCount > 0
      ? Math.round(
          (quizRows.reduce((sum, r) => sum + r.score / r.totalQuestions, 0) / quizCount) * 1000,
        ) / 10
      : 0;

  const recentQuizzes = quizRows.slice(0, 10).reverse().map((r) => ({
    date: r.createdAt.toISOString().split("T")[0],
    score: r.score,
    total: r.totalQuestions,
  }));

  res.json({
    essay_count: essayCount,
    avg_band: avgBand,
    recent_essays: recentEssays,
    quiz_count: quizCount,
    avg_quiz_score: avgQuizScore,
    recent_quizzes: recentQuizzes,
  });
});

export default router;
