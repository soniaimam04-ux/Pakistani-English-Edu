import React, { useState } from "react";
import { useGenerateQuestions, useSaveQuizResult } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, Play, CheckCircle2, XCircle, ArrowRight, Trophy, RefreshCcw } from "lucide-react";

export default function Practice() {
  const [examType, setExamType] = useState<"IELTS" | "TOEFL">("IELTS");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [questionType, setQuestionType] = useState<"vocabulary" | "grammar" | "reading">("vocabulary");
  
  const generateMutation = useGenerateQuestions();
  const saveResult = useSaveQuizResult();

  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const startQuiz = () => {
    generateMutation.mutate({
      data: {
        exam_type: examType,
        difficulty,
        question_type: questionType
      }
    }, {
      onSuccess: (data) => {
        setQuestions(data.questions);
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowExplanation(false);
        setScore(0);
        setIsFinished(false);
      }
    });
  };

  const handleSelectAnswer = (option: string) => {
    if (showExplanation) return; // Prevent changing answer
    setSelectedAnswer(option);
    setShowExplanation(true);
    
    if (option === questions[currentIndex].correct_answer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
      saveResult.mutate({
        data: {
          exam_type: examType,
          difficulty,
          question_type: questionType,
          score: score + (selectedAnswer === questions[currentIndex].correct_answer ? 1 : 0),
          total_questions: questions.length
        }
      });
    }
  };

  if (isFinished) {
    const finalScore = score;
    const total = questions.length;
    const percentage = Math.round((finalScore / total) * 100);
    
    return (
      <div className="max-w-2xl mx-auto py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border rounded-2xl p-10 text-center shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-primary/10 to-transparent -z-10"></div>
          
          <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 outline outline-8 outline-card shadow-sm">
            <Trophy className="w-12 h-12 text-accent" />
          </div>
          
          <h2 className="text-3xl font-serif font-bold mb-2">Practice Complete!</h2>
          <p className="text-muted-foreground mb-8">You've completed the {difficulty} {examType} {questionType} drill.</p>
          
          <div className="text-7xl font-bold font-serif text-primary mb-2">
            {percentage}%
          </div>
          <p className="text-lg font-medium text-muted-foreground mb-10">
            {finalScore} out of {total} correct
          </p>
          
          <button 
            onClick={() => setQuestions([])}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
          >
            <RefreshCcw className="w-5 h-5" /> Start New Session
          </button>
        </motion.div>
      </div>
    );
  }

  if (questions.length > 0) {
    const q = questions[currentIndex];
    const isCorrect = selectedAnswer === q.correct_answer;
    
    return (
      <div className="max-w-3xl mx-auto pb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Question {currentIndex + 1} of {questions.length}</h2>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded font-medium">{examType}</span>
              <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded font-medium capitalize">{difficulty}</span>
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-primary">Score: {score}</div>
        </div>

        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-card border rounded-2xl p-8 shadow-sm mb-6"
        >
          <h3 className="text-xl md:text-2xl font-serif font-medium leading-relaxed mb-8">
            {q.question}
          </h3>
          
          <div className="space-y-3">
            {q.options.map((opt: string, i: number) => {
              const isSelected = selectedAnswer === opt;
              const isActuallyCorrect = opt === q.correct_answer;
              
              let btnClass = "bg-background border-2 border-border hover:border-primary/50 text-foreground";
              if (showExplanation) {
                if (isActuallyCorrect) btnClass = "bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400";
                else if (isSelected) btnClass = "bg-destructive/10 border-destructive text-destructive dark:text-red-400";
                else btnClass = "bg-background border-border opacity-50";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelectAnswer(opt)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-xl font-medium transition-all ${btnClass} flex items-center justify-between group`}
                >
                  <span>{opt}</span>
                  {showExplanation && isActuallyCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                  {showExplanation && isSelected && !isActuallyCorrect && <XCircle className="w-5 h-5 text-destructive" />}
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence>
          {showExplanation && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-6 mb-6 flex gap-4 ${isCorrect ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100' : 'bg-primary/5 text-primary'}`}
            >
              <div className="shrink-0 mt-1">
                {isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> : <BrainCircuit className="w-6 h-6 text-primary" />}
              </div>
              <div>
                <h4 className="font-bold mb-1">{isCorrect ? 'Excellent!' : 'Not quite right.'}</h4>
                <p className="leading-relaxed opacity-90">{q.explanation}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showExplanation && (
          <div className="flex justify-end">
            <button 
              onClick={nextQuestion}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Practice'} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <header className="mb-10 text-center">
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Precision Drill</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">Targeted practice sessions to build the specific skills you need for exam day.</p>
      </header>

      <div className="bg-card border rounded-3xl p-8 md:p-12 shadow-sm max-w-2xl mx-auto">
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-bold tracking-wider uppercase text-muted-foreground mb-3">Exam Focus</label>
            <div className="grid grid-cols-2 gap-3">
              {(["IELTS", "TOEFL"] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setExamType(type)}
                  className={`py-4 rounded-xl font-bold transition-all border-2 ${examType === type ? 'border-primary bg-primary/5 text-primary' : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold tracking-wider uppercase text-muted-foreground mb-3">Skill Area</label>
            <div className="grid grid-cols-3 gap-3">
              {(["vocabulary", "grammar", "reading"] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setQuestionType(type)}
                  className={`py-3 rounded-xl font-medium capitalize transition-all border-2 ${questionType === type ? 'border-primary bg-primary/5 text-primary' : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold tracking-wider uppercase text-muted-foreground mb-3">Intensity</label>
            <div className="grid grid-cols-3 gap-3">
              {(["easy", "medium", "hard"] as const).map(level => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`py-3 rounded-xl font-medium capitalize transition-all border-2 ${difficulty === level ? 'border-accent bg-accent/10 text-foreground' : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'}`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t">
            <button 
              onClick={startQuiz}
              disabled={generateMutation.isPending}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {generateMutation.isPending ? (
                <><BrainCircuit className="w-6 h-6 animate-pulse" /> Generating Session...</>
              ) : (
                <><Play className="w-6 h-6 fill-current" /> Start Practice</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
