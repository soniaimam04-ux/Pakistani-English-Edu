import React, { useState } from "react";
import { useGradeEssay, useSaveEssayResult } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, Sparkles, RefreshCcw, PenTool } from "lucide-react";
import { useToast } from "@/components/ui/toast"; // assuming it exists or handled by Toaster

export default function EssayGrader() {
  const [text, setText] = useState("");
  const [examType, setExamType] = useState<"IELTS" | "TOEFL">("IELTS");
  const gradeEssay = useGradeEssay();
  const saveResult = useSaveEssayResult();
  
  const [result, setResult] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.length < 150) return;

    gradeEssay.mutate({
      data: { essay_text: text, exam_type: examType }
    }, {
      onSuccess: (data) => {
        setResult(data);
        saveResult.mutate({
          data: {
            exam_type: examType,
            overall_band: data.overall_band,
            task_response_band: data.task_response,
            coherence_band: data.coherence,
            lexical_band: data.lexical,
            grammar_band: data.grammar
          }
        });
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Essay Grader</h1>
        <p className="text-muted-foreground mt-2 text-lg">Instant, precise feedback aligned with official scoring rubrics.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmit} className="bg-card border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <label className="font-serif font-semibold text-lg">Your Essay</label>
              <div className="flex bg-secondary p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setExamType("IELTS")}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${examType === "IELTS" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  IELTS
                </button>
                <button
                  type="button"
                  onClick={() => setExamType("TOEFL")}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${examType === "TOEFL" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  TOEFL
                </button>
              </div>
            </div>
            
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your essay here..."
              className="w-full h-[400px] p-4 bg-background border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-base leading-relaxed"
            />
            
            <div className="flex items-center justify-between mt-4">
              <span className={`text-sm ${text.length < 150 && text.length > 0 ? "text-destructive" : "text-muted-foreground"}`}>
                {text.length} characters (min 150)
              </span>
              <button
                type="submit"
                disabled={text.length < 150 || gradeEssay.isPending}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {gradeEssay.isPending ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
                ) : (
                  <><Sparkles className="w-4 h-4 text-accent" /> Grade Essay</>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {!result && !gradeEssay.isPending && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 text-center text-muted-foreground min-h-[400px]"
              >
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <PenTool className="w-8 h-8 opacity-50" />
                </div>
                <p>Submit your essay to receive a detailed breakdown of your score, strengths, and areas for improvement.</p>
              </motion.div>
            )}

            {gradeEssay.isPending && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full border rounded-2xl flex flex-col items-center justify-center p-8 text-center bg-card min-h-[400px]"
              >
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-muted rounded-full"></div>
                  <div className="w-20 h-20 border-4 border-primary rounded-full border-t-transparent animate-spin absolute inset-0"></div>
                  <Sparkles className="w-6 h-6 text-accent absolute inset-0 m-auto" />
                </div>
                <h3 className="mt-6 text-lg font-serif font-semibold">Reading your essay...</h3>
                <p className="text-muted-foreground mt-2 text-sm max-w-[250px]">Evaluating grammar, coherence, and lexical resource.</p>
              </motion.div>
            )}

            {result && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card border rounded-2xl p-6 shadow-md overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -z-10"></div>
                
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Overall Score</h3>
                    <div className="text-5xl font-bold font-serif text-primary mt-1">
                      {result.overall_band.toFixed(1)}
                    </div>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-xl border-4 border-card outline outline-1 outline-accent/30 shadow-sm">
                    {examType}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <ScoreBox label="Task Response" score={result.task_response} />
                  <ScoreBox label="Coherence" score={result.coherence} />
                  <ScoreBox label="Lexical" score={result.lexical} />
                  <ScoreBox label="Grammar" score={result.grammar} />
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 font-semibold font-serif mb-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      Strengths
                    </h4>
                    <ul className="space-y-2">
                      {result.strengths.map((s: string, i: number) => (
                        <li key={i} className="text-sm flex items-start gap-2 text-foreground/90">
                          <span className="text-emerald-500 mt-0.5">•</span>
                          <span className="leading-snug">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {result.corrections.length > 0 && (
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold font-serif mb-3">
                        <AlertCircle className="w-5 h-5 text-destructive" />
                        Corrections
                      </h4>
                      <ul className="space-y-2 bg-destructive/5 rounded-xl p-4 border border-destructive/10">
                        {result.corrections.map((c: string, i: number) => (
                          <li key={i} className="text-sm flex items-start gap-2 text-foreground/90">
                            <span className="text-destructive mt-0.5 font-bold">→</span>
                            <span className="leading-snug">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="bg-primary text-primary-foreground rounded-xl p-5 shadow-sm relative overflow-hidden">
                    <Sparkles className="absolute -bottom-2 -right-2 w-16 h-16 text-primary-foreground/10" />
                    <h4 className="font-serif font-semibold mb-2">Pro Tip</h4>
                    <p className="text-sm leading-relaxed text-primary-foreground/90 relative z-10">{result.tip}</p>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t flex justify-end">
                  <button 
                    onClick={() => { setText(""); setResult(null); }}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <RefreshCcw className="w-4 h-4" /> Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ScoreBox({ label, score }: { label: string, score: number }) {
  return (
    <div className="bg-background rounded-xl p-3 border shadow-sm">
      <div className="text-xs text-muted-foreground font-medium mb-1 truncate" title={label}>{label}</div>
      <div className="text-lg font-bold font-serif">{score.toFixed(1)}</div>
    </div>
  );
}
