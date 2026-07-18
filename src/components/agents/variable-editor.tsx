"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { AgentVariable } from "@/types";

interface VariableEditorProps {
  variables: AgentVariable[];
  onChange: (variables: AgentVariable[]) => void;
}

export function VariableEditor({ variables, onChange }: VariableEditorProps) {
  function addVariable() {
    onChange([...variables, { key: "", label: "", type: "string", required: false }]);
  }

  function updateVariable(index: number, field: keyof AgentVariable, value: string | boolean) {
    const updated = variables.map((v, i) =>
      i === index ? { ...v, [field]: value } : v
    );
    onChange(updated);
  }

  function removeVariable(index: number) {
    onChange(variables.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">Template Variables</label>
        <Button variant="ghost" size="sm" onClick={addVariable}>
          <Plus className="h-4 w-4 mr-1" /> Add Variable
        </Button>
      </div>
      {variables.length === 0 && (
        <p className="text-sm text-muted-foreground py-4 text-center">No variables defined</p>
      )}
      {variables.map((v, i) => (
        <div key={i} className="flex items-start gap-2 rounded-lg border border-border p-3">
          <div className="flex-1 grid grid-cols-2 gap-2">
            <Input
              placeholder="key (e.g. event_name)"
              value={v.key}
              onChange={(e) => updateVariable(i, "key", e.target.value)}
            />
            <Input
              placeholder="Label"
              value={v.label}
              onChange={(e) => updateVariable(i, "label", e.target.value)}
            />
            <Select
              options={[
                { value: "string", label: "Text" },
                { value: "number", label: "Number" },
                { value: "boolean", label: "Yes/No" },
                { value: "date", label: "Date" },
              ]}
              value={v.type}
              onChange={(e) => updateVariable(i, "type", e.target.value)}
            />
            <div className="flex items-center">
              <Switch
                checked={v.required}
                onCheckedChange={(checked) => updateVariable(i, "required", checked)}
                label="Required"
              />
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => removeVariable(i)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ))}
    </div>
  );
}
