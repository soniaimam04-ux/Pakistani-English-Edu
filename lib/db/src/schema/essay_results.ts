import { pgTable, serial, text, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const essayResultsTable = pgTable("essay_results", {
  id: serial("id").primaryKey(),
  examType: text("exam_type").notNull(),
  overallBand: real("overall_band").notNull(),
  taskResponseBand: real("task_response_band").notNull(),
  coherenceBand: real("coherence_band").notNull(),
  lexicalBand: real("lexical_band").notNull(),
  grammarBand: real("grammar_band").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertEssayResultSchema = createInsertSchema(essayResultsTable).omit({ id: true, createdAt: true });
export type InsertEssayResult = z.infer<typeof insertEssayResultSchema>;
export type EssayResultRow = typeof essayResultsTable.$inferSelect;
