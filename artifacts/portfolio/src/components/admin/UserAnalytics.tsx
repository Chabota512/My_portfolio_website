import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Loader2, RefreshCw, Users, Eye, Clock, MousePointerClick, Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";

/* ─── Types ───────────────────────────────────────────────────────────────── */
interface SectionView { section: string; count: number }
interface LinkClick   { element: string; count: number }
interface DeviceRow   { deviceType: string | null; count: number }
interface ReferrerRow { referrer: string | null; count: number }
interface DayRow      { date: string; visitors: number }
interface RecentVisit {
  id: number; sessionId: string | null; deviceType: string | null;
  referrer: string | null; createdAt: string;
}
interface AnalyticsData {
  totalVisitors: number;
  totalPageViews: number;
  avgTimeOnPage: number;
  sectionViews: SectionView[];
  linkClicks: LinkClick[];
  deviceBreakdown: DeviceRow[];
  topReferrers: ReferrerRow[];
  visitorsByDay: DayRow[];
  recentVisits: RecentVisit[];
}

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
function fmtTime(seconds: number): string {
  if (!seconds) return "—";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
function fmtDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
}
function humanSection(s: string): string {
  const map: Record<string, string> = {
    hero:         "Hero",
    expertise:    "What I Do",
    projects:     "Featured Projects",
    explorations: "Explorations",
    skills:       "Skills",
    achievements: "Achievements",
    about:        "About",
    analyzer:     "AI Assistant",
    contact:      "Contact",
  };
  return map[s] ?? s;
}

/* ─── Summary card ────────────────────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, sub }: {
  icon: React.ElementType; label: string; value: string | number; sub?: string
}) {
  return (
    <div className="border border-border rounded-lg p-4 bg-card/50 space-y-2">
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono uppercase tracking-wider">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="text-3xl font-mono font-bold text-foreground leading-none">{value}</p>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

/* ─── Horizontal bar chart ────────────────────────────────────────────────── */
function BarList({ rows, keyLabel, valueLabel, colorClass = "bg-primary" }: {
  rows: { key: string; value: number }[];
  keyLabel: string;
  valueLabel: string;
  colorClass?: string;
}) {
  if (!rows.length) return <p className="text-sm text-muted-foreground py-4">No data yet.</p>;
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <div className="space-y-2.5">
      <div className="flex justify-between text-xs font-mono text-muted-foreground mb-3">
        <span>{keyLabel}</span><span>{valueLabel}</span>
      </div>
      {rows.map((r) => (
        <div key={r.key} className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-foreground/80 truncate">{r.key}</span>
            <span className="font-mono text-muted-foreground ml-3 shrink-0">{r.value}</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-500", colorClass)}
              style={{ width: `${(r.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Sparkline (visitors by day) ────────────────────────────────────────── */
function Sparkline({ data }: { data: DayRow[] }) {
  if (!data.length) return <p className="text-sm text-muted-foreground py-4">No data yet.</p>;
  const max = Math.max(...data.map((d) => d.visitors), 1);
  const H = 60;
  const W = 100;
  const step = W / Math.max(data.length - 1, 1);
  const points = data.map((d, i) => {
    const x = i * step;
    const y = H - (d.visitors / max) * H;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-20" preserveAspectRatio="none">
        <polyline
          points={points}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {data.map((d, i) => (
          <circle
            key={i}
            cx={i * step}
            cy={H - (d.visitors / max) * H}
            r="1.5"
            fill="hsl(var(--primary))"
          />
        ))}
      </svg>
      <div className="flex justify-between text-xs font-mono text-muted-foreground">
        <span>{data[0]?.date}</span>
        <span>{data[data.length - 1]?.date}</span>
      </div>
    </div>
  );
}

/* ─── Device icon ─────────────────────────────────────────────────────────── */
function DeviceIcon({ type }: { type: string | null }) {
  if (type === "mobile") return <Smartphone className="h-3.5 w-3.5" />;
  if (type === "tablet") return <Tablet className="h-3.5 w-3.5" />;
  return <Monitor className="h-3.5 w-3.5" />;
}

/* ─── Main component ──────────────────────────────────────────────────────── */
export function UserAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/analytics", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to load analytics");
      setData(await res.json() as AnalyticsData);
    } catch (err: unknown) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const totalDevices = data?.deviceBreakdown.reduce((s, r) => s + Number(r.count), 0) ?? 1;

  return (
    <div className="h-full flex flex-col bg-background/50">
      <div className="p-6 border-b border-border bg-card/50 flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-xl font-serif font-semibold tracking-tight">User Analytics</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Who's visiting, what they read, and how long they stay.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={load} disabled={loading} className="gap-2 shrink-0">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          Refresh
        </Button>
      </div>

      <ScrollArea className="flex-1 p-4 md:p-6 pb-10">
        {loading && !data && (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {data && (
          <div className="max-w-4xl space-y-8">

            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <StatCard icon={Users}            label="Unique Visitors"  value={data.totalVisitors}
                sub="unique sessions" />
              <StatCard icon={Eye}              label="Page Views"        value={data.totalPageViews} />
              <StatCard icon={Clock}            label="Avg Time on Page"  value={fmtTime(data.avgTimeOnPage)}
                sub="across all visits" />
            </div>

            {/* Visitors by day */}
            <div className="border border-border rounded-lg p-5 bg-card/50 space-y-4">
              <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider">
                Visitors — Last 14 Days
              </h3>
              <Sparkline data={data.visitorsByDay} />
            </div>

            {/* Section views + Link clicks side by side */}
            <div className="grid md:grid-cols-2 gap-5">
              <div className="border border-border rounded-lg p-5 bg-card/50 space-y-4">
                <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <Eye className="h-3.5 w-3.5" /> Section Interest
                </h3>
                <BarList
                  rows={data.sectionViews.map((s) => ({ key: humanSection(s.section), value: Number(s.count) }))}
                  keyLabel="Section"
                  valueLabel="Views"
                  colorClass="bg-primary"
                />
              </div>
              <div className="border border-border rounded-lg p-5 bg-card/50 space-y-4">
                <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <MousePointerClick className="h-3.5 w-3.5" /> Link Clicks
                </h3>
                <BarList
                  rows={data.linkClicks.map((l) => ({ key: l.element ?? "unknown", value: Number(l.count) }))}
                  keyLabel="Link"
                  valueLabel="Clicks"
                  colorClass="bg-emerald-500"
                />
              </div>
            </div>

            {/* Device breakdown + Top referrers */}
            <div className="grid md:grid-cols-2 gap-5">
              <div className="border border-border rounded-lg p-5 bg-card/50 space-y-4">
                <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider">
                  Device Breakdown
                </h3>
                {data.deviceBreakdown.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No data yet.</p>
                ) : (
                  <div className="space-y-3">
                    {data.deviceBreakdown.map((d) => {
                      const pct = Math.round((Number(d.count) / totalDevices) * 100);
                      return (
                        <div key={d.deviceType ?? "unknown"} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1.5 text-foreground/80 capitalize">
                              <DeviceIcon type={d.deviceType} />
                              {d.deviceType ?? "unknown"}
                            </span>
                            <span className="font-mono text-muted-foreground">{d.count} · {pct}%</span>
                          </div>
                          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="border border-border rounded-lg p-5 bg-card/50 space-y-4">
                <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider">
                  Traffic Sources
                </h3>
                <BarList
                  rows={data.topReferrers.map((r) => ({ key: r.referrer ?? "direct", value: Number(r.count) }))}
                  keyLabel="Source"
                  valueLabel="Visits"
                  colorClass="bg-violet-500"
                />
              </div>
            </div>

            {/* Recent visits */}
            <div className="border border-border rounded-lg bg-card/50 overflow-hidden">
              <div className="px-5 py-4 border-b border-border">
                <h3 className="text-sm font-mono font-medium text-muted-foreground uppercase tracking-wider">
                  Recent Visitors
                </h3>
              </div>
              {data.recentVisits.length === 0 ? (
                <p className="text-sm text-muted-foreground p-5">No visits recorded yet. Share your portfolio link to start tracking.</p>
              ) : (
                <div className="divide-y divide-border">
                  {data.recentVisits.map((v) => (
                    <div key={v.id} className="px-5 py-3 flex items-center gap-4 text-sm">
                      <DeviceIcon type={v.deviceType} />
                      <div className="flex-1 min-w-0">
                        <span className="text-foreground/70 capitalize">{v.deviceType ?? "unknown"}</span>
                        <span className="text-muted-foreground/60 mx-2">·</span>
                        <span className="text-muted-foreground text-xs truncate">{v.referrer ?? "direct"}</span>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground shrink-0">{fmtDate(v.createdAt)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}
      </ScrollArea>
    </div>
  );
}
