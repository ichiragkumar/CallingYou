"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { MOCK_AGENTS, MOCK_CUSTOMERS } from "@/lib/mock-data";
import { CHANNEL_LABELS } from "@/lib/constants";
import type { Channel } from "@/types";

export default function CreateCampaignPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<Channel>("voice");
  const [agentId, setAgentId] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);

  function toggleCustomer(id: string) {
    setSelectedCustomers((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  function handleCreate() {
    if (!name.trim()) { toast("Campaign name is required", "error"); return; }
    toast("Campaign created!", "success");
    router.push("/dashboard/campaigns");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Create Campaign</h2>

      <Card>
        <CardHeader><CardTitle>Campaign Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Campaign Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. TechConf Attendance Confirmation" />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Channel"
              options={Object.entries(CHANNEL_LABELS).map(([v, l]) => ({ value: v, label: l }))}
              value={channel}
              onChange={(e) => setChannel(e.target.value as Channel)}
            />
            <Select
              label="Agent"
              options={[
                { value: "", label: "Select an agent..." },
                ...MOCK_AGENTS.filter((a) => a.isActive).map((a) => ({ value: a.id, label: a.name })),
              ]}
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
            />
          </div>
          <Input label="Schedule (optional)" type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} hint="Leave empty to start manually" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Select Customers ({selectedCustomers.length})</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {MOCK_CUSTOMERS.map((c) => (
              <label key={c.id} className="flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/50 transition-colors">
                <input
                  type="checkbox"
                  checked={selectedCustomers.includes(c.id)}
                  onChange={() => toggleCustomer(c.id)}
                  className="h-4 w-4 rounded border-border accent-primary"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.phone}</p>
                </div>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button variant="primary" onClick={handleCreate}>Create Campaign</Button>
      </div>
    </div>
  );
}
