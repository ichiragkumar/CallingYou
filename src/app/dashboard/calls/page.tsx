"use client";

import { useState, useMemo } from "react";
import { Phone, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn, formatDate, formatDuration, formatPhone } from "@/lib/utils";
import { MOCK_TASKS, MOCK_CALLS, MOCK_CUSTOMERS, MOCK_AGENTS, MOCK_TRANSCRIPTS } from "@/lib/mock-data";
import type { CallTranscript } from "@/types";

const STATUS_BADGE: Record<string, "info" | "warning" | "success" | "destructive"> = {
  queued: "info", ringing: "info", in_progress: "warning", completed: "success", failed: "destructive",
};

const OUTCOME_MAP: Record<string, { variant: "success" | "warning" | "info" | "destructive"; label: string }> = {
  answered_human: { variant: "success", label: "Answered" },
  answered_voicemail: { variant: "info", label: "Voicemail" },
  no_answer: { variant: "warning", label: "No Answer" },
  busy: { variant: "warning", label: "Busy" },
  failed_technical: { variant: "destructive", label: "Failed" },
};

export default function CallsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [outcomeFilter, setOutcomeFilter] = useState("all");
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);

  const rows = useMemo(() => {
    return MOCK_TASKS.map((task) => {
      const call = MOCK_CALLS.find((c) => c.taskId === task.id);
      const customer = MOCK_CUSTOMERS.find((c) => c.id === task.customerId);
      const agent = MOCK_AGENTS.find((a) => a.id === task.agentId);
      return { task, call, customer, agent };
    }).filter((row) => {
      if (search) {
        const s = search.toLowerCase();
        if (!row.customer?.name.toLowerCase().includes(s) && !row.customer?.phone.includes(s)) return false;
      }
      if (statusFilter !== "all" && row.task.status !== statusFilter) return false;
      if (outcomeFilter !== "all" && row.call?.outcome !== outcomeFilter) return false;
      return true;
    });
  }, [search, statusFilter, outcomeFilter]);

  const selectedCall = MOCK_CALLS.find((c) => c.id === selectedCallId);
  const selectedTask = selectedCall ? MOCK_TASKS.find((t) => t.id === selectedCall.taskId) : null;
  const selectedCustomer = selectedTask ? MOCK_CUSTOMERS.find((c) => c.id === selectedTask.customerId) : null;
  const selectedTranscripts = selectedCallId
    ? MOCK_TRANSCRIPTS.filter((t) => t.callId === selectedCallId).sort((a, b) => a.turnIndex - b.turnIndex)
    : [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Call Queue</h2>

      <div className="flex flex-wrap gap-3">
        <Input placeholder="Search customer..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-64" />
        <Select
          options={[
            { value: "all", label: "All Status" },
            { value: "queued", label: "Queued" },
            { value: "in_progress", label: "In Progress" },
            { value: "completed", label: "Completed" },
            { value: "failed", label: "Failed" },
          ]}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-40"
        />
        <Select
          options={[
            { value: "all", label: "All Outcomes" },
            { value: "answered_human", label: "Answered" },
            { value: "no_answer", label: "No Answer" },
            { value: "busy", label: "Busy" },
            { value: "answered_voicemail", label: "Voicemail" },
          ]}
          value={outcomeFilter}
          onChange={(e) => setOutcomeFilter(e.target.value)}
          className="w-44"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className={selectedCallId ? "xl:col-span-3" : "xl:col-span-5"}>
          <CardContent className="p-0">
            {rows.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <Phone className="h-12 w-12 text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No calls found</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Agent</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Outcome</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Retries</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map(({ task, call, customer, agent }) => (
                    <TableRow
                      key={task.id}
                      className={cn("cursor-pointer", call?.id === selectedCallId && "bg-muted")}
                      onClick={() => setSelectedCallId(call?.id || null)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar name={customer?.name || "?"} size="sm" />
                          <div>
                            <p className="text-sm font-medium">{customer?.name}</p>
                            <p className="text-xs text-muted-foreground">{customer ? formatPhone(customer.phone) : ""}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{agent?.name || "—"}</TableCell>
                      <TableCell>
                        <Badge variant={STATUS_BADGE[task.status] || "default"}>{task.status.replace("_", " ")}</Badge>
                      </TableCell>
                      <TableCell>
                        {call?.outcome && OUTCOME_MAP[call.outcome] ? (
                          <Badge variant={OUTCOME_MAP[call.outcome].variant}>{OUTCOME_MAP[call.outcome].label}</Badge>
                        ) : (
                          <span className="text-sm text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {call?.durationSeconds ? formatDuration(call.durationSeconds) : "—"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {call?.retryCount || 0}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDate(task.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {selectedCallId && selectedCall && (
          <div className="xl:col-span-2 space-y-4">
            <Card>
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle>Call Details</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setSelectedCallId(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {selectedCustomer && (
                  <div>
                    <p className="text-muted-foreground">Customer</p>
                    <p className="font-medium">{selectedCustomer.name}</p>
                    <p className="text-muted-foreground">{formatPhone(selectedCustomer.phone)}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <Badge variant={STATUS_BADGE[selectedCall.status] || "default"}>{selectedCall.status}</Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Outcome</p>
                    {selectedCall.outcome ? (
                      <Badge variant={OUTCOME_MAP[selectedCall.outcome]?.variant || "default"}>
                        {OUTCOME_MAP[selectedCall.outcome]?.label || selectedCall.outcome}
                      </Badge>
                    ) : (
                      <span>—</span>
                    )}
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p>{selectedCall.durationSeconds ? formatDuration(selectedCall.durationSeconds) : "—"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Retries</p>
                    <p>{selectedCall.retryCount}</p>
                  </div>
                </div>
                {selectedCall.twilioCallSid && (
                  <div>
                    <p className="text-muted-foreground">Twilio SID</p>
                    <p className="font-mono text-xs">{selectedCall.twilioCallSid}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Transcript
                  {selectedCall.status === "in_progress" && (
                    <span className="flex items-center gap-1 text-xs text-primary">
                      <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Live
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TranscriptView transcripts={selectedTranscripts} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

function TranscriptView({ transcripts }: { transcripts: CallTranscript[] }) {
  if (transcripts.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-6">No transcript available</p>;
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {transcripts.map((t) => (
        <div key={t.id} className={cn("flex", t.speaker === "agent" ? "justify-start" : "justify-end")}>
          <div
            className={cn(
              "max-w-[85%] rounded-xl px-4 py-2.5",
              t.speaker === "agent"
                ? "bg-primary/10 border border-primary/20"
                : "bg-muted"
            )}
          >
            <p className="text-xs font-medium text-muted-foreground mb-1">
              {t.speaker === "agent" ? "Agent" : "Customer"}
            </p>
            <p className="text-sm text-foreground">{t.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
