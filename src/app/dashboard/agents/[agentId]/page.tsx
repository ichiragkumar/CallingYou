"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Modal } from "@/components/ui/modal";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { VariableEditor } from "@/components/agents/variable-editor";
import { MOCK_AGENTS, MOCK_TASKS, MOCK_CALLS } from "@/lib/mock-data";
import { VERTICAL_LABELS, VOICE_LABELS, PERSONALITY_LABELS } from "@/lib/constants";
import { formatDate, formatDuration } from "@/lib/utils";
import type { AgentVariable, AgentVoice, AgentPersonality, OrgVertical } from "@/types";

export default function AgentDetailPage({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = use(params);
  const router = useRouter();
  const { toast } = useToast();
  const agent = MOCK_AGENTS.find((a) => a.id === agentId);
  const [deleteModal, setDeleteModal] = useState(false);

  const [name, setName] = useState(agent?.name || "");
  const [description, setDescription] = useState(agent?.description || "");
  const [vertical, setVertical] = useState<OrgVertical>(agent?.vertical as OrgVertical || "custom");
  const [scriptTemplate, setScriptTemplate] = useState(agent?.scriptTemplate || "");
  const [systemPrompt, setSystemPrompt] = useState(agent?.systemPrompt || "");
  const [voice, setVoice] = useState<AgentVoice>(agent?.voice as AgentVoice || "alloy");
  const [personality, setPersonality] = useState<AgentPersonality>(agent?.personality as AgentPersonality || "professional");
  const [variables, setVariables] = useState<AgentVariable[]>(agent?.variables || []);
  const [isActive, setIsActive] = useState(agent?.isActive ?? true);
  const [maxRetries, setMaxRetries] = useState(agent?.maxRetries ?? 3);
  const [retryInterval, setRetryInterval] = useState(agent?.retryIntervalMinutes ?? 30);

  if (!agent) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h3 className="text-lg font-medium text-foreground">Agent not found</h3>
        <Button variant="outline" className="mt-4" onClick={() => router.push("/dashboard/agents")}>
          Back to Agents
        </Button>
      </div>
    );
  }

  const agentTasks = MOCK_TASKS.filter((t) => t.agentId === agentId);
  const agentCalls = MOCK_CALLS.filter((c) => agentTasks.some((t) => t.id === c.taskId));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">{agent.name}</h2>
        <div className="flex items-center gap-3">
          <Switch checked={isActive} onCheckedChange={setIsActive} label={isActive ? "Active" : "Inactive"} />
          <Button variant="destructive" size="sm" onClick={() => setDeleteModal(true)}>
            <Trash2 className="h-4 w-4 mr-1" /> Delete
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>Basic Info</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Agent Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
          <Select
            label="Vertical"
            options={Object.entries(VERTICAL_LABELS).map(([v, l]) => ({ value: v, label: l }))}
            value={vertical}
            onChange={(e) => setVertical(e.target.value as OrgVertical)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Script & Prompt</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Textarea label="Script Template" value={scriptTemplate} onChange={(e) => setScriptTemplate(e.target.value)} rows={4} />
          <Textarea label="System Prompt" value={systemPrompt} onChange={(e) => setSystemPrompt(e.target.value)} rows={4} />
          <VariableEditor variables={variables} onChange={setVariables} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Voice & Personality</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Select label="Voice" options={Object.entries(VOICE_LABELS).map(([v, l]) => ({ value: v, label: l }))} value={voice} onChange={(e) => setVoice(e.target.value as AgentVoice)} />
            <Select label="Personality" options={Object.entries(PERSONALITY_LABELS).map(([v, l]) => ({ value: v, label: l }))} value={personality} onChange={(e) => setPersonality(e.target.value as AgentPersonality)} />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <Input label="Max Retries" type="number" value={maxRetries} onChange={(e) => setMaxRetries(Number(e.target.value))} />
            <Input label="Retry Interval (min)" type="number" value={retryInterval} onChange={(e) => setRetryInterval(Number(e.target.value))} />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button variant="primary" onClick={() => toast("Agent updated!", "success")}>Save Changes</Button>
      </div>

      <Tabs defaultValue="tasks">
        <TabsList>
          <TabsTrigger value="tasks">Tasks ({agentTasks.length})</TabsTrigger>
          <TabsTrigger value="calls">Calls ({agentCalls.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="tasks">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {agentTasks.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="text-sm">{t.taskType.replace(/_/g, " ")}</TableCell>
                      <TableCell><Badge variant={t.status === "completed" ? "success" : t.status === "failed" ? "destructive" : "info"}>{t.status}</Badge></TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDate(t.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="calls">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Outcome</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {agentCalls.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell><Badge variant={c.status === "completed" ? "success" : "info"}>{c.status}</Badge></TableCell>
                      <TableCell className="text-sm">{c.outcome?.replace(/_/g, " ") || "—"}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{c.durationSeconds ? formatDuration(c.durationSeconds) : "—"}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDate(c.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} title="Delete Agent" description="This action cannot be undone.">
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={() => setDeleteModal(false)}>Cancel</Button>
          <Button variant="destructive" onClick={() => { toast("Agent deleted", "info"); router.push("/dashboard/agents"); }}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
