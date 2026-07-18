"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";
import { MOCK_ORG } from "@/lib/mock-data";
import { TIMEZONES } from "@/lib/constants";

export default function IntegrationsPage() {
  const { toast } = useToast();
  const [externalMode, setExternalMode] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");
  const [testing, setTesting] = useState(false);
  const [startTime, setStartTime] = useState(MOCK_ORG.businessHoursStart);
  const [endTime, setEndTime] = useState(MOCK_ORG.businessHoursEnd);
  const [timezone, setTimezone] = useState(MOCK_ORG.timezone);
  const [consent, setConsent] = useState(MOCK_ORG.complianceCallRecordingConsent);
  const [residency, setResidency] = useState(MOCK_ORG.dataResidencyMode);

  async function testConnection() {
    setTesting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setTesting(false);
    toast("Connection successful!", "success");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Integrations</h2>

      <Card>
        <CardHeader>
          <CardTitle>Data Destination</CardTitle>
          <CardDescription>Choose where call data and transcripts are stored</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Switch
            checked={externalMode}
            onCheckedChange={setExternalMode}
            label={externalMode ? "Push to External Webhook" : "Store Internally"}
            description={externalMode ? "Data will be sent to your webhook endpoint" : "Data stored securely in CallingYou's database"}
          />
          {externalMode && (
            <div className="space-y-3 pl-14">
              <Input
                label="Webhook URL"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://api.yourcompany.com/webhooks/calls"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={testConnection}
                disabled={testing || !webhookUrl}
              >
                {testing ? <><Spinner size="sm" /> Testing...</> : "Test Connection"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Phone Configuration</CardTitle>
          <CardDescription>Your Twilio phone number for outbound calls</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="font-medium text-foreground">+1 (555) 000-0000</p>
              <p className="text-sm text-muted-foreground">Twilio — provisioned</p>
            </div>
            <Button variant="outline" size="sm" disabled>Coming Soon</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Business Hours</CardTitle>
          <CardDescription>Calls will only be placed during these hours</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Start Time" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            <Input label="End Time" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
            <Select
              label="Timezone"
              options={TIMEZONES.map((tz) => ({ value: tz, label: tz }))}
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Compliance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Switch
            checked={consent}
            onCheckedChange={setConsent}
            label="Require call recording consent disclosure"
            description="Agent will inform the customer that the call is being recorded before proceeding"
          />
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Data Residency</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setResidency("shared")}
                className={`rounded-lg border p-4 text-left transition-colors ${residency === "shared" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
              >
                <p className="font-medium text-foreground">Shared</p>
                <p className="text-xs text-muted-foreground mt-1">Multi-tenant database with RLS isolation</p>
              </button>
              <button
                onClick={() => setResidency("dedicated")}
                className={`rounded-lg border p-4 text-left transition-colors ${residency === "dedicated" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
              >
                <p className="font-medium text-foreground">Dedicated</p>
                <p className="text-xs text-muted-foreground mt-1">Isolated database instance (Enterprise)</p>
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="primary" onClick={() => toast("Settings saved!", "success")}>Save Settings</Button>
      </div>
    </div>
  );
}
