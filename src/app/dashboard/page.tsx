"use client";

import Link from "next/link";
import { Bot, Phone, Users, TrendingUp, ArrowRight, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { cn, formatDate, formatDuration } from "@/lib/utils";
import { MOCK_DASHBOARD_STATS, MOCK_AGENTS, MOCK_TASKS, MOCK_CALLS, MOCK_CUSTOMERS } from "@/lib/mock-data";

const WEEKLY_CALLS = [
  { day: "Mon", count: 12 },
  { day: "Tue", count: 18 },
  { day: "Wed", count: 24 },
  { day: "Thu", count: 15 },
  { day: "Fri", count: 28 },
  { day: "Sat", count: 8 },
  { day: "Sun", count: 5 },
];

const maxCalls = Math.max(...WEEKLY_CALLS.map((d) => d.count));

const statusBadge: Record<string, "info" | "warning" | "success" | "destructive"> = {
  queued: "info",
  in_progress: "warning",
  completed: "success",
  failed: "destructive",
  dialing: "info",
};

const outcomeBadge: Record<string, { variant: "success" | "warning" | "info" | "destructive"; label: string }> = {
  answered_human: { variant: "success", label: "Answered" },
  answered_voicemail: { variant: "info", label: "Voicemail" },
  no_answer: { variant: "warning", label: "No Answer" },
  busy: { variant: "warning", label: "Busy" },
  failed_technical: { variant: "destructive", label: "Failed" },
};

export default function DashboardPage() {
  const stats = MOCK_DASHBOARD_STATS;
  const answerPct = (stats.analytics.answerRate * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Bot className="h-5 w-5" />} label="Total Agents" value={stats.totalAgents} sub={`${stats.activeAgents} active`} />
        <StatCard icon={<Phone className="h-5 w-5" />} label="Active Calls" value={1} sub="in progress now" accent />
        <StatCard icon={<Users className="h-5 w-5" />} label="Total Customers" value={stats.totalCustomers} sub="contacts imported" />
        <StatCard
          icon={<TrendingUp className="h-5 w-5" />}
          label="Answer Rate"
          value={`${answerPct}%`}
          sub="of all calls answered"
          accent={Number(answerPct) > 50}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent Calls</CardTitle>
            <Link href="/dashboard/calls" className="text-sm text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Agent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Outcome</TableHead>
                  <TableHead>Duration</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_TASKS.slice(0, 5).map((task) => {
                  const call = MOCK_CALLS.find((c) => c.taskId === task.id);
                  const customer = MOCK_CUSTOMERS.find((c) => c.id === task.customerId);
                  const agent = MOCK_AGENTS.find((a) => a.id === task.agentId);
                  return (
                    <TableRow key={task.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar name={customer?.name || "?"} size="sm" />
                          <span className="text-sm font-medium">{customer?.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{agent?.name}</TableCell>
                      <TableCell>
                        <Badge variant={statusBadge[task.status] || "default"}>
                          {task.status.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {call?.outcome ? (
                          <Badge variant={outcomeBadge[call.outcome]?.variant || "default"}>
                            {outcomeBadge[call.outcome]?.label || call.outcome}
                          </Badge>
                        ) : (
                          <span className="text-sm text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {call?.durationSeconds ? formatDuration(call.durationSeconds) : "—"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/dashboard/agents/create" className="block">
                <Button variant="primary" className="w-full justify-start gap-2">
                  <Plus className="h-4 w-4" /> Create Agent
                </Button>
              </Link>
              <Link href="/dashboard/calls" className="block">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Phone className="h-4 w-4" /> View Call Queue
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Agent Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {MOCK_AGENTS.map((agent) => (
                <Link
                  key={agent.id}
                  href={`/dashboard/agents/${agent.id}`}
                  className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted transition-colors"
                >
                  <Avatar name={agent.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">{agent.taskType.replace("_", " ")}</p>
                  </div>
                  <Badge variant={agent.isActive ? "success" : "default"}>
                    {agent.isActive ? "Active" : "Inactive"}
                  </Badge>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Calls This Week</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3 h-40">
            {WEEKLY_CALLS.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium text-foreground">{d.count}</span>
                <div
                  className="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
                  style={{ height: `${(d.count / maxCalls) * 100}%` }}
                  title={`${d.day}: ${d.count} calls`}
                />
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub: string;
  accent?: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className={cn("text-muted-foreground", accent && "text-primary")}>{icon}</div>
        </div>
        <p className={cn("mt-2 text-3xl font-bold", accent ? "text-primary" : "text-foreground")}>
          {value}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
      </CardContent>
    </Card>
  );
}
