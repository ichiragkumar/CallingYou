"use client";

import Link from "next/link";
import { Bot } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VERTICAL_LABELS, VOICE_LABELS, PERSONALITY_LABELS } from "@/lib/constants";
import type { Agent } from "@/types";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link href={`/dashboard/agents/${agent.id}`}>
      <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
        <CardContent className="p-5 space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{agent.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {VERTICAL_LABELS[agent.vertical]}
                </p>
              </div>
            </div>
            <Badge variant={agent.isActive ? "success" : "default"}>
              {agent.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{agent.description}</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{agent.taskType.replace(/_/g, " ")}</Badge>
            <Badge variant="outline">{VOICE_LABELS[agent.voice]}</Badge>
            <Badge variant="outline">{PERSONALITY_LABELS[agent.personality]}</Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
