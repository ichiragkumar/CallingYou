"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { AgentCard } from "@/components/agents/agent-card";
import { MOCK_AGENTS } from "@/lib/mock-data";
import { VERTICAL_LABELS } from "@/lib/constants";
import type { OrgVertical } from "@/types";

export default function AgentsPage() {
  const [verticalFilter, setVerticalFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = MOCK_AGENTS.filter((a) => {
    if (verticalFilter !== "all" && a.vertical !== verticalFilter) return false;
    if (statusFilter === "active" && !a.isActive) return false;
    if (statusFilter === "inactive" && a.isActive) return false;
    return true;
  });

  const verticalOptions = [
    { value: "all", label: "All Verticals" },
    ...Object.entries(VERTICAL_LABELS).map(([value, label]) => ({ value, label })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">AI Agents</h2>
        <Link href="/dashboard/agents/create">
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-1" /> Create Agent
          </Button>
        </Link>
      </div>

      <div className="flex gap-3">
        <Select
          options={verticalOptions}
          value={verticalFilter}
          onChange={(e) => setVerticalFilter(e.target.value as OrgVertical | "all")}
          className="w-48"
        />
        <Select
          options={[
            { value: "all", label: "All Status" },
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ]}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-40"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Plus className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground">No agents found</h3>
          <p className="mt-1 text-sm text-muted-foreground">Create your first AI agent to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
}
