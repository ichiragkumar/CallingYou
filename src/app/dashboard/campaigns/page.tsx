"use client";

import Link from "next/link";
import { Plus, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { MOCK_CAMPAIGNS, MOCK_AGENTS } from "@/lib/mock-data";
import { CHANNEL_LABELS, CAMPAIGN_STATUS_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { CampaignStatus, Channel } from "@/types";

const statusVariant: Record<string, "success" | "warning" | "info" | "default" | "destructive"> = {
  draft: "default",
  scheduled: "info",
  running: "success",
  completed: "success",
  paused: "warning",
};

const channelVariant: Record<string, "info" | "success" | "warning" | "default"> = {
  voice: "info",
  sms: "success",
  email: "warning",
  whatsapp: "default",
};

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Campaigns</h2>
        <Link href="/dashboard/campaigns/create">
          <Button variant="primary"><Plus className="h-4 w-4 mr-1" /> Create Campaign</Button>
        </Link>
      </div>

      {MOCK_CAMPAIGNS.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <Megaphone className="h-12 w-12 text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No campaigns yet</p>
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Agent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Customers</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_CAMPAIGNS.map((campaign) => {
                  const agent = MOCK_AGENTS.find((a) => a.id === campaign.agentId);
                  return (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell>
                        <Badge variant={channelVariant[campaign.channel] || "default"}>
                          {CHANNEL_LABELS[campaign.channel as Channel]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{agent?.name || "—"}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[campaign.status] || "default"}>
                          {CAMPAIGN_STATUS_LABELS[campaign.status as CampaignStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{campaign.customerCount}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDate(campaign.createdAt)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
