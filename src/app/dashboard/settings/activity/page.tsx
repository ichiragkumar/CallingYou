"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MOCK_AUDIT_LOG } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

const ACTION_LABELS: Record<string, string> = {
  created_agent: "Created agent",
  invited_member: "Invited team member",
  created_campaign: "Created campaign",
  imported_customers: "Imported customers",
  updated_integration: "Updated integration settings",
  started_campaign: "Started campaign",
  deleted_agent: "Deleted agent",
  removed_member: "Removed team member",
};

const ACTION_BADGE: Record<string, "success" | "info" | "warning" | "default"> = {
  created_agent: "success",
  invited_member: "info",
  created_campaign: "success",
  imported_customers: "info",
  updated_integration: "warning",
  started_campaign: "success",
};

export default function ActivityPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Activity Log</h2>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>A record of all actions taken in your organization</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_AUDIT_LOG.map((entry) => (
              <div key={entry.id} className="flex items-start gap-4 rounded-lg border border-border p-4">
                <Avatar name={entry.actorName} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-foreground">{entry.actorName}</span>
                    <Badge variant={ACTION_BADGE[entry.action] || "default"}>
                      {ACTION_LABELS[entry.action] || entry.action}
                    </Badge>
                  </div>
                  {entry.targetId && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {entry.targetType}: {entry.targetId}
                    </p>
                  )}
                  {entry.metadata && Object.keys(entry.metadata).length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {Object.entries(entry.metadata)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" · ")}
                    </p>
                  )}
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{formatDate(entry.createdAt)}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
