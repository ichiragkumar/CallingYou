"use client";

import { useState } from "react";
import { TrendingUp, Phone, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { cn, formatDuration } from "@/lib/utils";
import { MOCK_ANALYTICS, MOCK_AGENTS } from "@/lib/mock-data";

const WEEKLY = [
  { day: "Mon", count: 12 }, { day: "Tue", count: 18 }, { day: "Wed", count: 24 },
  { day: "Thu", count: 15 }, { day: "Fri", count: 28 }, { day: "Sat", count: 8 }, { day: "Sun", count: 5 },
];
const maxWeekly = Math.max(...WEEKLY.map((d) => d.count));

const DURATION_DIST = [
  { range: "0-30s", count: 8 }, { range: "30s-1m", count: 22 }, { range: "1-2m", count: 45 },
  { range: "2-5m", count: 56 }, { range: "5m+", count: 25 },
];
const maxDist = Math.max(...DURATION_DIST.map((d) => d.count));

const OUTCOME_COLORS: Record<string, string> = {
  answered_human: "#3ecf8e", answered_voicemail: "#3b82f6", no_answer: "#f59e0b",
  busy: "#f97316", failed_technical: "#ef4444", answered_immediate_hangup: "#a855f7",
};

const OUTCOME_LABELS: Record<string, string> = {
  answered_human: "Answered", answered_voicemail: "Voicemail", no_answer: "No Answer",
  busy: "Busy", failed_technical: "Failed", answered_immediate_hangup: "Immediate Hangup",
};

const AGENT_STATS = [
  { agentId: "agt-001", calls: 78, answerRate: 0.72, avgDuration: 145, successRate: 0.68 },
  { agentId: "agt-002", calls: 52, answerRate: 0.58, avgDuration: 98, successRate: 0.51 },
  { agentId: "agt-003", calls: 26, answerRate: 0.45, avgDuration: 112, successRate: 0.38 },
];

type SortField = "calls" | "answerRate" | "avgDuration" | "successRate";

export default function AnalyticsPage() {
  const a = MOCK_ANALYTICS;
  const answerPct = (a.answerRate * 100).toFixed(1);
  const successRate = ((a.answeredCalls / a.totalCalls) * 100).toFixed(1);
  const [sortField, setSortField] = useState<SortField>("calls");
  const [sortAsc, setSortAsc] = useState(false);

  const entries = Object.entries(a.outcomeBreakdown).filter(([, v]) => v > 0);
  const total = entries.reduce((sum, [, v]) => sum + v, 0);
  let cumPct = 0;
  const segments = entries.map(([key, val]) => {
    const pct = (val / total) * 100;
    const start = cumPct;
    cumPct += pct;
    return { key, val, pct, start, color: OUTCOME_COLORS[key] || "#666" };
  });
  const gradient = segments.map((s) => `${s.color} ${s.start}% ${s.start + s.pct}%`).join(", ");

  const sortedAgents = [...AGENT_STATS].sort((a, b) => {
    const diff = a[sortField] - b[sortField];
    return sortAsc ? diff : -diff;
  });

  function toggleSort(field: SortField) {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(false); }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Analytics</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={<TrendingUp className="h-5 w-5" />} label="Answer Rate" value={`${answerPct}%`} sub="of all calls answered" accent />
        <MetricCard icon={<Phone className="h-5 w-5" />} label="Total Calls" value={a.totalCalls} sub="calls made" />
        <MetricCard icon={<Clock className="h-5 w-5" />} label="Avg Duration" value={formatDuration(a.averageDurationSeconds)} sub="per call" />
        <MetricCard icon={<CheckCircle className="h-5 w-5" />} label="Success Rate" value={`${successRate}%`} sub="calls resolved" accent />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Call Outcomes</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div className="relative h-44 w-44 shrink-0">
                <div
                  className="h-full w-full rounded-full"
                  style={{ background: `conic-gradient(${gradient})` }}
                />
                <div className="absolute inset-4 flex items-center justify-center rounded-full bg-card">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">{total}</p>
                    <p className="text-xs text-muted-foreground">total</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2 flex-1">
                {segments.map((s) => (
                  <div key={s.key} className="flex items-center gap-2 text-sm">
                    <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    <span className="flex-1 text-foreground">{OUTCOME_LABELS[s.key] || s.key}</span>
                    <span className="text-muted-foreground">{s.val}</span>
                    <span className="text-muted-foreground w-12 text-right">{s.pct.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Calls This Week</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-end gap-3 h-44">
              {WEEKLY.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs font-medium text-foreground">{d.count}</span>
                  <div
                    className="w-full rounded-t-md bg-primary/80 hover:bg-primary transition-colors"
                    style={{ height: `${(d.count / maxWeekly) * 100}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Agent Performance</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent</TableHead>
                <TableHead className="cursor-pointer" onClick={() => toggleSort("calls")}>
                  Total Calls {sortField === "calls" && (sortAsc ? "^" : "v")}
                </TableHead>
                <TableHead className="cursor-pointer" onClick={() => toggleSort("answerRate")}>
                  Answer Rate {sortField === "answerRate" && (sortAsc ? "^" : "v")}
                </TableHead>
                <TableHead className="cursor-pointer" onClick={() => toggleSort("avgDuration")}>
                  Avg Duration {sortField === "avgDuration" && (sortAsc ? "^" : "v")}
                </TableHead>
                <TableHead className="cursor-pointer" onClick={() => toggleSort("successRate")}>
                  Success Rate {sortField === "successRate" && (sortAsc ? "^" : "v")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedAgents.map((stat) => {
                const agent = MOCK_AGENTS.find((a) => a.id === stat.agentId);
                const arPct = (stat.answerRate * 100).toFixed(0);
                const srPct = (stat.successRate * 100).toFixed(0);
                return (
                  <TableRow key={stat.agentId}>
                    <TableCell className="font-medium">{agent?.name || stat.agentId}</TableCell>
                    <TableCell>{stat.calls}</TableCell>
                    <TableCell>
                      <Badge variant={stat.answerRate > 0.6 ? "success" : stat.answerRate > 0.4 ? "warning" : "destructive"}>
                        {arPct}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDuration(stat.avgDuration)}</TableCell>
                    <TableCell>
                      <Badge variant={stat.successRate > 0.6 ? "success" : stat.successRate > 0.4 ? "warning" : "destructive"}>
                        {srPct}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Call Duration Distribution</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {DURATION_DIST.map((d) => (
            <div key={d.range} className="flex items-center gap-3">
              <span className="w-16 text-sm text-muted-foreground text-right">{d.range}</span>
              <div className="flex-1 h-6 bg-muted rounded-md overflow-hidden">
                <div
                  className="h-full bg-primary/70 rounded-md transition-all"
                  style={{ width: `${(d.count / maxDist) * 100}%` }}
                />
              </div>
              <span className="w-8 text-sm text-foreground text-right">{d.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ icon, label, value, sub, accent }: { icon: React.ReactNode; label: string; value: string | number; sub: string; accent?: boolean }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className={cn("text-muted-foreground", accent && "text-primary")}>{icon}</div>
        </div>
        <p className={cn("mt-2 text-3xl font-bold", accent ? "text-primary" : "text-foreground")}>{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
      </CardContent>
    </Card>
  );
}
