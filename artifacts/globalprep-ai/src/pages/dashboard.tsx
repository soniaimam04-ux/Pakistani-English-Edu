import React from "react";
import { useGetProgressSummary } from "@workspace/api-client-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PenTool, BrainCircuit, TrendingUp, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: summary, isLoading, isError } = useGetProgressSummary();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 bg-muted rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-muted rounded-xl"></div>)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-80 bg-muted rounded-xl"></div>
          <div className="h-80 bg-muted rounded-xl"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 text-center bg-card rounded-xl border shadow-sm">
        <h2 className="text-xl font-serif mb-2">Unable to load progress</h2>
        <p className="text-muted-foreground">Please try refreshing the page.</p>
      </div>
    );
  }

  const hasData = summary && (summary.essay_count > 0 || summary.quiz_count > 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-10"
    >
      <header>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Progress Overview</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your journey to academic excellence.</p>
      </header>

      {hasData ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard 
              icon={<PenTool className="w-5 h-5 text-accent" />}
              label="Essays Graded"
              value={summary.essay_count.toString()}
            />
            <StatCard 
              icon={<TrendingUp className="w-5 h-5 text-emerald-500" />}
              label="Avg. Band Score"
              value={summary.avg_band.toFixed(1)}
              suffix="/ 9.0"
            />
            <StatCard 
              icon={<BrainCircuit className="w-5 h-5 text-accent" />}
              label="Quizzes Taken"
              value={summary.quiz_count.toString()}
            />
            <StatCard 
              icon={<Trophy className="w-5 h-5 text-emerald-500" />}
              label="Avg. Quiz Score"
              value={`${Math.round((summary.avg_quiz_score) * 100)}%`}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {summary.recent_essays.length > 0 && (
              <div className="bg-card border rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-serif font-semibold mb-6">Band Score Trend</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={summary.recent_essays.slice().reverse()}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                        dy={10}
                      />
                      <YAxis 
                        domain={[0, 9]} 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                        dx={-10}
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                        labelFormatter={(val) => new Date(val).toLocaleDateString()}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="band" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        dot={{ r: 4, fill: "hsl(var(--primary))", strokeWidth: 0 }}
                        activeDot={{ r: 6, fill: "hsl(var(--accent))", strokeWidth: 0 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {summary.recent_quizzes.length > 0 && (
              <div className="bg-card border rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-serif font-semibold mb-6">Recent Quiz Accuracy</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={summary.recent_quizzes.slice().reverse().map(q => ({
                      ...q,
                      percentage: Math.round((q.score / q.total) * 100)
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                        dy={10}
                      />
                      <YAxis 
                        domain={[0, 100]} 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                        tickFormatter={(val) => `${val}%`}
                        dx={-10}
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                        labelFormatter={(val) => new Date(val).toLocaleDateString()}
                        formatter={(val) => [`${val}%`, 'Score']}
                      />
                      <Bar 
                        dataKey="percentage" 
                        fill="hsl(var(--accent))" 
                        radius={[4, 4, 0, 0]}
                        maxBarSize={50}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="bg-card border-dashed border-2 rounded-2xl p-12 text-center max-w-2xl mx-auto mt-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-serif font-semibold mb-2">Your journey begins here</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            You haven't completed any essays or practice quizzes yet. Every great achievement starts with a single step.
          </p>
          <div className="flex justify-center gap-4">
            <a href={import.meta.env.BASE_URL + "essay"} className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Grade an Essay
            </a>
            <a href={import.meta.env.BASE_URL + "questions"} className="bg-secondary text-secondary-foreground px-6 py-2.5 rounded-lg font-medium hover:bg-secondary/80 transition-colors">
              Take a Quiz
            </a>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function StatCard({ icon, label, value, suffix }: { icon: React.ReactNode, label: string, value: string, suffix?: string }) {
  return (
    <div className="bg-card border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-secondary rounded-lg">
          {icon}
        </div>
        <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold">{value}</span>
        {suffix && <span className="text-muted-foreground font-medium">{suffix}</span>}
      </div>
    </div>
  );
}
