import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import {
  Loader2, Sparkles, AlertTriangle, CheckCircle2, TrendingUp,
  ChevronDown, ChevronUp, Target, Lightbulb, ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─── Types ───────────────────────────────────────────────────────────────── */
interface SectionReport {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

interface ProjectReport {
  title: string;
  overallScore: number;
  scores: {
    clarity: number;
    depth: number;
    evidence: number;
    engineeringThinking: number;
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

interface AnalysisResult {
  overallScore: number;
  overallSummary: string;
  topPriorities: string[];
  hero: SectionReport;
  about: SectionReport;
  projects: ProjectReport[];
  explorations: SectionReport;
  skills: SectionReport;
}

/* ─── Score helpers ───────────────────────────────────────────────────────── */
function scoreColor(score: number): string {
  if (score >= 8) return "text-emerald-400";
  if (score >= 5) return "text-amber-400";
  return "text-red-400";
}
function scoreBg(score: number): string {
  if (score >= 8) return "bg-emerald-400/10 border-emerald-400/30";
  if (score >= 5) return "bg-amber-400/10 border-amber-400/30";
  return "bg-red-400/10 border-red-400/30";
}
function scoreLabel(score: number): string {
  if (score >= 8) return "Strong";
  if (score >= 6) return "Good";
  if (score >= 5) return "OK";
  if (score >= 3) return "Weak";
  return "Poor";
}

/* ─── Score badge ─────────────────────────────────────────────────────────── */
function ScoreBadge({ score, label }: { score: number; label?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono font-semibold", scoreBg(score))}>
      <span className={scoreColor(score)}>{score}/10</span>
      {label && <span className="text-muted-foreground">· {label}</span>}
    </div>
  );
}

/* ─── Score bar ───────────────────────────────────────────────────────────── */
function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className={cn("font-mono font-semibold", scoreColor(score))}>{score}/10 · {scoreLabel(score)}</span>
      </div>
      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700",
            score >= 8 ? "bg-emerald-400" : score >= 5 ? "bg-amber-400" : "bg-red-400",
          )}
          style={{ width: `${score * 10}%` }}
        />
      </div>
    </div>
  );
}

/* ─── Section card ────────────────────────────────────────────────────────── */
function SectionCard({ title, report }: { title: string; report: SectionReport }) {
  const [open, setOpen] = useState(report.score < 7);

  return (
    <div className={cn("border rounded-lg overflow-hidden", scoreBg(report.score))}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">{title}</span>
          <ScoreBadge score={report.score} />
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/10 pt-3">
          {report.strengths.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3" /> Strengths
              </p>
              <ul className="space-y-1">
                {report.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex gap-2">
                    <span className="text-emerald-400/60 shrink-0">·</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {report.weaknesses.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-mono text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="h-3 w-3" /> Weaknesses
              </p>
              <ul className="space-y-1">
                {report.weaknesses.map((w, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex gap-2">
                    <span className="text-red-400/60 shrink-0">·</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {report.suggestions.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Lightbulb className="h-3 w-3" /> Suggestions
              </p>
              <ul className="space-y-1">
                {report.suggestions.map((s, i) => (
                  <li key={i} className="text-xs text-foreground/80 flex gap-2">
                    <span className="text-amber-400/60 shrink-0">→</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Project card ────────────────────────────────────────────────────────── */
function ProjectCard({ project }: { project: ProjectReport }) {
  const [open, setOpen] = useState(project.overallScore < 7);

  return (
    <div className={cn("border rounded-lg overflow-hidden", scoreBg(project.overallScore))}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-medium truncate text-left">{project.title}</span>
          <ScoreBadge score={project.overallScore} />
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-4 border-t border-white/10 pt-3">
          {/* 4 dimension scores */}
          <div className="space-y-2.5 p-3 bg-background/30 rounded-md">
            <ScoreBar label="Clarity" score={project.scores.clarity} />
            <ScoreBar label="Depth" score={project.scores.depth} />
            <ScoreBar label="Evidence" score={project.scores.evidence} />
            <ScoreBar label="Engineering Thinking" score={project.scores.engineeringThinking} />
          </div>

          {project.strengths.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3" /> Strengths
              </p>
              <ul className="space-y-1">
                {project.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex gap-2">
                    <span className="text-emerald-400/60 shrink-0">·</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.weaknesses.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-mono text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="h-3 w-3" /> Weaknesses
              </p>
              <ul className="space-y-1">
                {project.weaknesses.map((w, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex gap-2">
                    <span className="text-red-400/60 shrink-0">·</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.suggestions.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Lightbulb className="h-3 w-3" /> How to improve
              </p>
              <ul className="space-y-1">
                {project.suggestions.map((s, i) => (
                  <li key={i} className="text-xs text-foreground/80 flex gap-2">
                    <span className="text-amber-400/60 shrink-0">→</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Main component ──────────────────────────────────────────────────────── */
export function PortfolioAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const runAnalysis = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/admin/analyze-portfolio", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const e = (await res.json()) as { error: string };
        throw new Error(e.error);
      }
      const data = (await res.json()) as AnalysisResult;
      setResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Analysis failed";
      toast({ title: "Analysis failed", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-background/50">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-xl font-serif font-semibold tracking-tight">Portfolio Analyzer</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Gemini reviews your content and tells you exactly what's weak and how to fix it.
          </p>
        </div>
        <Button onClick={runAnalysis} disabled={loading} className="gap-2 shrink-0">
          {loading
            ? <><Loader2 className="h-4 w-4 animate-spin" /> Analyzing…</>
            : <><Sparkles className="h-4 w-4" /> {result ? "Re-analyze" : "Run Analysis"}</>}
        </Button>
      </div>

      <ScrollArea className="flex-1 p-4 md:p-6 pb-10">
        {/* Empty state */}
        {!loading && !result && (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Target className="h-7 w-7 text-primary/60" />
            </div>
            <div>
              <p className="text-base font-medium">Ready to review your portfolio</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                Gemini will score every section on Clarity, Depth, Evidence, and Engineering Thinking — then tell you exactly what to improve.
              </p>
            </div>
            <Button onClick={runAnalysis} className="gap-2 mt-2">
              <Sparkles className="h-4 w-4" /> Run Analysis
            </Button>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <div>
              <p className="text-base font-medium">Reading your portfolio…</p>
              <p className="text-sm text-muted-foreground mt-1">Gemini is evaluating every section. This takes about 10 seconds.</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div className="max-w-3xl space-y-8">

            {/* Overall score */}
            <div className={cn("rounded-xl border p-6 flex flex-col sm:flex-row gap-6 items-start", scoreBg(result.overallScore))}>
              <div className="flex flex-col items-center justify-center shrink-0">
                <span className={cn("text-6xl font-mono font-bold leading-none", scoreColor(result.overallScore))}>
                  {result.overallScore}
                </span>
                <span className="text-xs text-muted-foreground font-mono mt-1">out of 10</span>
              </div>
              <div className="space-y-3 flex-1">
                <p className="text-sm font-medium leading-relaxed">{result.overallSummary}</p>
                {result.topPriorities?.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="h-3 w-3" /> Top priorities
                    </p>
                    {result.topPriorities.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                        <span className={cn("font-mono font-bold shrink-0 text-xs", scoreColor(result.overallScore))}>
                          {i + 1}.
                        </span>
                        {p}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Projects */}
            {result.projects?.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5" /> Featured Projects
                </h3>
                {result.projects.map((p, i) => (
                  <ProjectCard key={i} project={p} />
                ))}
              </div>
            )}

            {/* Other sections */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider">
                Other Sections
              </h3>
              {result.hero && <SectionCard title="Hero" report={result.hero} />}
              {result.about && <SectionCard title="About" report={result.about} />}
              {result.explorations && <SectionCard title="Explorations" report={result.explorations} />}
              {result.skills && <SectionCard title="Skills" report={result.skills} />}
            </div>

          </div>
        )}
      </ScrollArea>
    </div>
  );
}
