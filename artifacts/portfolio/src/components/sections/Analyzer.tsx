import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAnalyzeProject } from "@workspace/api-client-react";
import { BrainCircuit, CheckCircle2, ChevronRight, Loader2, Sparkles, Target, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  title: z.string().min(2, "Title is required"),
  problem: z.string().min(10, "Please describe the problem (min 10 chars)"),
  solution: z.string().min(10, "Please describe your solution (min 10 chars)"),
  role: z.string().optional(),
  tools: z.string().optional(),
  decisions: z.string().optional(),
  results: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function Analyzer() {
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const analyzeMutation = useAnalyzeProject();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      problem: "",
      solution: "",
      role: "",
      tools: "",
      decisions: "",
      results: "",
    },
  });

  function onSubmit(data: FormValues) {
    analyzeMutation.mutate({ data }, {
      onSuccess: (result) => {
        setAnalysisResult(result);
      }
    });
  }

  function resetAnalyzer() {
    setAnalysisResult(null);
    form.reset();
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-500 bg-green-500/10 border-green-500/20";
    if (score >= 5) return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
    return "text-red-500 bg-red-500/10 border-red-500/20";
  };

  return (
    <section id="analyzer" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-6">
            <BrainCircuit className="h-4 w-4" />
            <span className="font-mono text-sm font-medium uppercase tracking-wider">AI Feature</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Portfolio Analyzer.</h2>
          <p className="text-lg text-muted-foreground">
            Paste a project description below. The AI will evaluate its clarity, engineering depth, and impact, giving you actionable feedback to improve your portfolio.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {!analysisResult ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card className="border-primary/20 shadow-lg bg-card/50 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle>Project Details</CardTitle>
                    <CardDescription>Fill out as much detail as possible for better analysis.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Project Title *</FormLabel>
                                <FormControl>
                                  <Input placeholder="e.g., Autonomous Agri-Rover" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Your Role</FormLabel>
                                <FormControl>
                                  <Input placeholder="e.g., Lead Mechatronics Engineer" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="problem"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>The Problem *</FormLabel>
                              <FormControl>
                                <Textarea className="min-h-[80px]" placeholder="What problem were you trying to solve?" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="solution"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>The Solution / Approach *</FormLabel>
                              <FormControl>
                                <Textarea className="min-h-[100px]" placeholder="How did you solve it? What was your approach?" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <FormField
                            control={form.control}
                            name="tools"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Tools & Technologies</FormLabel>
                                <FormControl>
                                  <Input placeholder="ROS, C++, SolidWorks..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                           <FormField
                            control={form.control}
                            name="results"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Results & Impact</FormLabel>
                                <FormControl>
                                  <Input placeholder="Reduced latency by 40%..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="decisions"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Key Engineering Decisions</FormLabel>
                              <FormControl>
                                <Textarea className="min-h-[80px]" placeholder="Why did you choose your specific approach?" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button 
                          type="submit" 
                          size="lg" 
                          className="w-full text-base font-semibold"
                          disabled={analyzeMutation.isPending}
                          data-testid="button-submit-analysis"
                        >
                          {analyzeMutation.isPending ? (
                            <>
                              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                              Analyzing Engineering Depth...
                            </>
                          ) : (
                            <>
                              <Sparkles className="mr-2 h-5 w-5" />
                              Analyze Project
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <Card className="border-primary/30 shadow-xl bg-card">
                  <CardHeader className="text-center pb-8 border-b border-border/50">
                    <CardTitle className="text-3xl mb-2">Analysis Complete</CardTitle>
                    <CardDescription className="text-base text-foreground font-medium">
                      Overall Score: <span className="text-3xl font-bold text-primary ml-2">{analysisResult.overall}/10</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-8 space-y-8">
                    
                    {/* Scores Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { label: "Clarity", data: analysisResult.clarity, icon: Target },
                        { label: "Engineering Depth", data: analysisResult.depth, icon: BrainCircuit },
                        { label: "Evidence/Results", data: analysisResult.evidence, icon: CheckCircle2 },
                        { label: "Engineering Thinking", data: analysisResult.engineeringThinking, icon: Zap }
                      ].map((item) => (
                        <div key={item.label} className="p-4 rounded-xl border border-border bg-muted/30">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2 font-semibold">
                              <item.icon className="h-4 w-4 text-muted-foreground" />
                              {item.label}
                            </div>
                            <Badge variant="outline" className={`font-bold ${getScoreColor(item.data.score)}`}>
                              {item.data.score}/10
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.data.feedback}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Strengths */}
                      <div className="space-y-4">
                        <h4 className="font-bold text-lg flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-500" /> 
                          Strengths
                        </h4>
                        <ul className="space-y-2">
                          {analysisResult.strengths.map((str: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <ChevronRight className="h-4 w-4 mt-0.5 text-green-500 shrink-0" />
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Suggestions */}
                      <div className="space-y-4">
                        <h4 className="font-bold text-lg flex items-center gap-2">
                          <Target className="h-5 w-5 text-yellow-500" /> 
                          Areas to Improve
                        </h4>
                        <ul className="space-y-2">
                          {analysisResult.suggestions.map((sugg: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <ChevronRight className="h-4 w-4 mt-0.5 text-yellow-500 shrink-0" />
                              <span>{sugg}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Verdict */}
                    <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
                      <h4 className="font-bold mb-2">Final Verdict</h4>
                      <p className="text-muted-foreground italic">"{analysisResult.verdict}"</p>
                    </div>

                    <div className="flex justify-center pt-4">
                      <Button onClick={resetAnalyzer} variant="outline" data-testid="button-analyze-another">
                        Analyze Another Project
                      </Button>
                    </div>

                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
