import React from "react";
import { useMatchScholarships, ScholarshipProfile } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Globe2, GraduationCap, MapPin, Calendar, DollarSign, Target, Loader2 } from "lucide-react";

export default function Scholarships() {
  const matchMutation = useMatchScholarships();
  
  const { register, handleSubmit, watch } = useForm<ScholarshipProfile>({
    defaultValues: {
      field_of_study: "",
      gpa: 3.5,
      ielts_score: null,
      toefl_score: null,
      preferred_country: "Any",
      financial_need: false
    }
  });

  const onSubmit = (data: ScholarshipProfile) => {
    // Convert string inputs to correct types if needed
    matchMutation.mutate({
      data: {
        ...data,
        gpa: Number(data.gpa),
        ielts_score: data.ielts_score ? Number(data.ielts_score) : null,
        toefl_score: data.toefl_score ? Number(data.toefl_score) : null,
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-4">
          <Globe2 className="w-4 h-4 text-accent" />
          Global Opportunities
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Scholarship Matchmaker</h1>
        <p className="text-muted-foreground mt-2 text-lg max-w-2xl">Find funding opportunities tailored to your academic profile and study destination goals.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <div className="bg-card border rounded-2xl p-6 shadow-sm sticky top-6">
            <h2 className="font-serif font-semibold text-xl mb-6">Your Profile</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Field of Study</label>
                <input 
                  {...register("field_of_study", { required: true })}
                  placeholder="e.g. Computer Science, Law"
                  className="w-full p-2.5 bg-background border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex justify-between">
                  <span>GPA</span>
                  <span className="text-muted-foreground">{watch("gpa")} / 4.0</span>
                </label>
                <input 
                  type="range" 
                  min="2.0" max="4.0" step="0.1"
                  {...register("gpa")}
                  className="w-full accent-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">IELTS Score</label>
                  <input 
                    type="number" step="0.5" min="0" max="9"
                    {...register("ielts_score")}
                    placeholder="Optional"
                    className="w-full p-2.5 bg-background border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">TOEFL Score</label>
                  <input 
                    type="number" min="0" max="120"
                    {...register("toefl_score")}
                    placeholder="Optional"
                    className="w-full p-2.5 bg-background border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Destination</label>
                <select 
                  {...register("preferred_country")}
                  className="w-full p-2.5 bg-background border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="Any">Anywhere</option>
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Europe">Europe</option>
                </select>
              </div>

              <label className="flex items-center gap-3 p-3 bg-secondary rounded-lg cursor-pointer">
                <input 
                  type="checkbox" 
                  {...register("financial_need")}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <div className="flex flex-col">
                  <span className="font-medium text-sm">Financial Need</span>
                  <span className="text-xs text-muted-foreground">Include need-based aid</span>
                </div>
              </label>

              <button 
                type="submit" 
                disabled={matchMutation.isPending}
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 mt-4"
              >
                {matchMutation.isPending ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Searching...</>
                ) : (
                  <><Target className="w-5 h-5 text-accent" /> Find Matches</>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!matchMutation.data && !matchMutation.isPending && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[400px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 text-center text-muted-foreground"
              >
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                  <GraduationCap className="w-10 h-10 text-muted-foreground/60" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-2">Discover Your Future</h3>
                <p className="max-w-sm">Fill out your profile on the left to uncover scholarships perfectly matched to your academic journey.</p>
              </motion.div>
            )}

            {matchMutation.isPending && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center"
              >
                <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
                <p className="font-medium animate-pulse">Scanning global databases...</p>
              </motion.div>
            )}

            {matchMutation.data && (
              <motion.div 
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-serif font-semibold">Found {matchMutation.data.scholarships.length} Matches</h3>
                </div>
                
                {matchMutation.data.scholarships.map((scholarship, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 p-6 flex items-start justify-end">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                        scholarship.eligibility_match === 'high' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        scholarship.eligibility_match === 'medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                      }`}>
                        {scholarship.eligibility_match} Match
                      </span>
                    </div>

                    <h4 className="text-xl font-serif font-bold text-primary pr-24 mb-2 group-hover:text-accent transition-colors">{scholarship.name}</h4>
                    
                    <div className="flex flex-wrap gap-4 text-sm font-medium mb-4">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="w-4 h-4" /> {scholarship.country}
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <DollarSign className="w-4 h-4" /> {scholarship.amount}
                      </div>
                      <div className="flex items-center gap-1.5 text-destructive/80">
                        <Calendar className="w-4 h-4" /> Due: {scholarship.deadline}
                      </div>
                    </div>

                    <p className="text-sm text-foreground/80 leading-relaxed bg-muted/50 p-4 rounded-lg">
                      <span className="font-semibold text-primary mr-2">Why you match:</span>
                      {scholarship.reasoning}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
