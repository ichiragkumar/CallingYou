"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { VariableEditor } from "@/components/agents/variable-editor";
import {
  VERTICAL_LABELS,
  DEFAULT_SCRIPT_TEMPLATES,
  VOICE_LABELS,
  PERSONALITY_LABELS,
} from "@/lib/constants";
import type { AgentVariable, AgentVoice, AgentPersonality, OrgVertical } from "@/types";

export default function CreateAgentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [vertical, setVertical] = useState<OrgVertical>("event");
  const [taskType, setTaskType] = useState("confirm_attendance");
  const [scriptTemplate, setScriptTemplate] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [voice, setVoice] = useState<AgentVoice>("nova");
  const [personality, setPersonality] = useState<AgentPersonality>("friendly");
  const [variables, setVariables] = useState<AgentVariable[]>([]);
  const [maxRetries, setMaxRetries] = useState(3);
  const [retryInterval, setRetryInterval] = useState(30);

  const templates = DEFAULT_SCRIPT_TEMPLATES.filter((t) => t.vertical === vertical);

  function applyTemplate(templateId: string) {
    const tpl = DEFAULT_SCRIPT_TEMPLATES.find((t) => t.id === templateId);
    if (tpl) {
      setScriptTemplate(tpl.template);
      setSystemPrompt(tpl.systemPrompt);
      setVariables(tpl.variables);
      setTaskType(tpl.id.includes("confirm") ? "confirm_attendance" : tpl.id.includes("delay") ? "delay_notification" : tpl.id.includes("fraud") ? "fraud_verification" : "event_reminder");
    }
  }

  function previewScript() {
    let preview = scriptTemplate;
    variables.forEach((v) => {
      preview = preview.replace(
        new RegExp(`\\{\\{${v.key}\\}\\}`, "g"),
        v.defaultValue || `[${v.label}]`
      );
    });
    return preview;
  }

  function handleCreate() {
    if (!name.trim()) {
      toast("Please enter an agent name", "error");
      return;
    }
    toast("Agent created successfully!", "success");
    router.push("/dashboard/agents");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Create Agent</h2>

      <Card>
        <CardHeader><CardTitle>Basic Info</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Agent Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Attendance Confirmer" />
          <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What does this agent do?" rows={2} />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Vertical"
              options={Object.entries(VERTICAL_LABELS).map(([v, l]) => ({ value: v, label: l }))}
              value={vertical}
              onChange={(e) => setVertical(e.target.value as OrgVertical)}
            />
            <Input label="Task Type" value={taskType} onChange={(e) => setTaskType(e.target.value)} placeholder="e.g. confirm_attendance" />
          </div>
        </CardContent>
      </Card>

      {templates.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Start from Template</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => applyTemplate(tpl.id)}
                  className="rounded-lg border border-border p-4 text-left hover:border-primary/50 transition-colors"
                >
                  <h4 className="font-medium text-foreground">{tpl.name}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{tpl.description}</p>
                  <div className="mt-2 flex gap-1">
                    {tpl.variables.slice(0, 3).map((v) => (
                      <Badge key={v.key} variant="outline" className="text-xs">{v.key}</Badge>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>Script & Prompt</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            label="Script Template"
            value={scriptTemplate}
            onChange={(e) => setScriptTemplate(e.target.value)}
            placeholder='Use {{variable_name}} for dynamic content. e.g. "Hi {{name}}, calling about {{event_name}}..."'
            rows={4}
          />
          <Textarea
            label="System Prompt"
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            placeholder="Instructions for the AI agent's behavior and personality..."
            rows={4}
          />
          <VariableEditor variables={variables} onChange={setVariables} />
          {scriptTemplate && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Preview</label>
              <div className="rounded-lg bg-muted p-4 text-sm text-foreground italic">
                {previewScript()}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Voice & Personality</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Voice"
              options={Object.entries(VOICE_LABELS).map(([v, l]) => ({ value: v, label: l }))}
              value={voice}
              onChange={(e) => setVoice(e.target.value as AgentVoice)}
            />
            <Select
              label="Personality"
              options={Object.entries(PERSONALITY_LABELS).map(([v, l]) => ({ value: v, label: l }))}
              value={personality}
              onChange={(e) => setPersonality(e.target.value as AgentPersonality)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Retry Settings</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Max Retries" type="number" value={maxRetries} onChange={(e) => setMaxRetries(Number(e.target.value))} min={0} max={10} />
            <Input label="Retry Interval (minutes)" type="number" value={retryInterval} onChange={(e) => setRetryInterval(Number(e.target.value))} min={1} />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button variant="primary" onClick={handleCreate}>Create Agent</Button>
      </div>
    </div>
  );
}
