import React, { useState } from "react";
import { useGetDailyVocabulary, useCheckVocabularyQuiz, useSaveQuizResult } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Volume2, ArrowRight, CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";

export default function Vocabulary() {
  const { data, isLoading } = useGetDailyVocabulary();
  const [mode, setMode] = useState<"study" | "quiz" | "results">("study");
  
  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Array<{word: string, selected_definition: string}>>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const checkQuiz = useCheckVocabularyQuiz();
  const saveResult = useSaveQuizResult();
  const [quizResults, setQuizResults] = useState<any>(null);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted-foreground font-medium animate-pulse">Curating today's lexicon...</p>
      </div>
    );
  }

  const words = data?.words || [];

  const startQuiz = () => {
    setMode("quiz");
    setCurrentWordIndex(0);
    setQuizAnswers([]);
  };

  const handleSelectDefinition = (definition: string) => {
    const currentWord = words[currentWordIndex].word;
    const newAnswers = [...quizAnswers, { word: currentWord, selected_definition: definition }];
    
    if (currentWordIndex < words.length - 1) {
      setQuizAnswers(newAnswers);
      setCurrentWordIndex(i => i + 1);
    } else {
      // Finished quiz
      setMode("results");
      checkQuiz.mutate({
        data: { answers: newAnswers, words }
      }, {
        onSuccess: (res) => {
          setQuizResults(res);
          saveResult.mutate({
            data: {
              exam_type: "IELTS", // Default to IELTS for vocab tracking
              difficulty: "medium",
              question_type: "vocabulary",
              score: res.score,
              total_questions: res.total
            }
          });
        }
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <header className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">Daily Lexicon</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">Master these high-impact words to elevate your reading comprehension and essay sophistication.</p>
      </header>

      {mode === "study" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {words.map((w, i) => (
              <WordCard key={i} word={w} index={i} />
            ))}
          </div>
          
          <div className="flex justify-center pt-8 border-t">
            <button 
              onClick={startQuiz}
              className="bg-primary text-primary-foreground px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 flex items-center gap-3"
            >
              Test Your Knowledge <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}

      {mode === "quiz" && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto">
          <div className="bg-card border rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="flex justify-between items-center mb-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <span>Question {currentWordIndex + 1} of {words.length}</span>
              <span>{Math.round(((currentWordIndex) / words.length) * 100)}%</span>
            </div>

            <div className="text-center mb-10">
              <h2 className="text-5xl font-serif font-bold text-primary mb-2">{words[currentWordIndex].word}</h2>
              <span className="text-muted-foreground font-medium italic">{words[currentWordIndex].part_of_speech}</span>
            </div>

            <div className="space-y-4">
              {/* Generate 4 options: the correct one + 3 random ones from other words */}
              {(() => {
                const correctDef = words[currentWordIndex].definition;
                const otherDefs = words.filter((_, i) => i !== currentWordIndex).map(w => w.definition);
                const shuffledOther = otherDefs.sort(() => 0.5 - Math.random()).slice(0, 3);
                const options = [correctDef, ...shuffledOther].sort(() => 0.5 - Math.random());
                
                return options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectDefinition(opt)}
                    className="w-full text-left p-5 rounded-xl border-2 border-border bg-background hover:border-primary hover:bg-primary/5 transition-all text-lg"
                  >
                    {opt}
                  </button>
                ));
              })()}
            </div>
          </div>
        </motion.div>
      )}

      {mode === "results" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">
          {!quizResults ? (
            <div className="text-center p-12">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="font-medium text-lg">Grading your responses...</p>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="bg-card border rounded-3xl p-10 text-center shadow-md relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-2 bg-accent"></div>
                <Trophy className="w-16 h-16 text-accent mx-auto mb-4" />
                <h2 className="text-3xl font-serif font-bold mb-2">Quiz Complete</h2>
                <div className="text-6xl font-bold font-serif text-primary my-6">
                  {quizResults.score} <span className="text-3xl text-muted-foreground">/ {quizResults.total}</span>
                </div>
                <p className="text-lg text-muted-foreground">
                  {quizResults.score === quizResults.total ? "Flawless performance! Your vocabulary is expanding." : "Good effort. Review the words you missed below."}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif font-bold text-xl px-2">Review</h3>
                {quizResults.results.map((res: any, i: number) => (
                  <div key={i} className={`p-5 rounded-2xl border ${res.correct ? 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/50' : 'bg-destructive/5 border-destructive/10'}`}>
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        {res.correct ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <XCircle className="w-6 h-6 text-destructive" />}
                      </div>
                      <div>
                        <h4 className="text-xl font-serif font-bold mb-1">{res.word}</h4>
                        <p className="text-foreground/80">{res.correct_definition}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center pt-6">
                <button 
                  onClick={() => setMode("study")}
                  className="flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  <RotateCcw className="w-4 h-4" /> Return to Study Mode
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function WordCard({ word, index }: { word: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-serif font-bold text-primary group-hover:text-accent transition-colors">{word.word}</h3>
          <span className="text-sm font-medium text-muted-foreground italic">{word.part_of_speech}</span>
        </div>
        <button className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors" title="Pronounce">
          <Volume2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex-1">
        <p className="text-foreground/90 font-medium mb-4">{word.definition}</p>
        <div className="bg-muted/50 p-4 rounded-xl border border-border/50 relative">
          <span className="absolute -top-3 left-4 bg-background px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Example</span>
          <p className="text-sm italic text-foreground/80 leading-relaxed">"{word.example}"</p>
        </div>
      </div>
    </motion.div>
  );
}
