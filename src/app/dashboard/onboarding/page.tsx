"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  UtensilsCrossed,
  Building2,
  Ticket,
  Wrench,
  ArrowLeft,
  ArrowRight,
  Check,
  UserPlus,
  X,
  User,
  Building,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { Stepper } from "@/components/onboarding/stepper";
import {
  VERTICAL_LABELS,
  VERTICAL_DESCRIPTIONS,
  DEFAULT_SCRIPT_TEMPLATES,
  VOICE_LABELS,
  PERSONALITY_LABELS,
  TIMEZONES,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { OrgVertical, AgentVoice, AgentPersonality, OrgMemberRole } from "@/types";

type OrgPath = "individual" | "business" | null;

const BUSINESS_STEPS = ["Type", "Company", "Vertical", "Agent", "Integrations", "Team"];
const INDIVIDUAL_STEPS = ["Type", "Your Info", "Agent", "Done"];

const verticalIcons: Record<OrgVertical, React.ReactNode> = {
  event: <Calendar className="h-6 w-6" />,
  food_delivery: <UtensilsCrossed className="h-6 w-6" />,
  banking: <Building2 className="h-6 w-6" />,
  ticketing: <Ticket className="h-6 w-6" />,
  custom: <Wrench className="h-6 w-6" />,
};

interface TeamInvite {
  email: string;
  role: OrgMemberRole;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [orgPath, setOrgPath] = useState<OrgPath>(null);
  const [step, setStep] = useState(1);
  const steps = orgPath === "individual" ? INDIVIDUAL_STEPS : BUSINESS_STEPS;

  const [companyName, setCompanyName] = useState("");
  const [companyDesc, setCompanyDesc] = useState("");

  const [vertical, setVertical] = useState<OrgVertical | null>(null);

  const [agentName, setAgentName] = useState("");
  const [scriptTemplate, setScriptTemplate] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [voice, setVoice] = useState<AgentVoice>("nova");
  const [personality, setPersonality] = useState<AgentPersonality>("friendly");

  const [webhookMode, setWebhookMode] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("18:00");
  const [timezone, setTimezone] = useState("America/New_York");
  const [consent, setConsent] = useState(false);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<OrgMemberRole>("admin");
  const [invites, setInvites] = useState<TeamInvite[]>([]);

  function next() {
    if (step === 3 && orgPath === "business" && vertical) {
      const tpl = DEFAULT_SCRIPT_TEMPLATES.find((t) => t.vertical === vertical);
      if (tpl && !scriptTemplate) {
        setScriptTemplate(tpl.template);
        setSystemPrompt(tpl.systemPrompt);
        setAgentName(tpl.name);
      }
    }
    setStep(step + 1);
  }

  function back() {
    setStep(step - 1);
  }

  function complete() {
    toast("Setup complete! Welcome to Ringcue.", "success");
    router.push("/dashboard");
  }

  function addInvite() {
    if (!inviteEmail.includes("@")) return;
    setInvites([...invites, { email: inviteEmail, role: inviteRole }]);
    setInviteEmail("");
  }

  return (
    <div className="mx-auto max-w-2xl py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Get Started with <span className="text-primary">Ringcue</span>
        </h1>
        <p className="text-muted-foreground">Set up your organization in a few simple steps</p>
      </div>

      <Stepper currentStep={step} steps={steps} />

      <Card>
        <CardContent className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">How will you use Ringcue?</h2>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setOrgPath("individual")}
                  className={cn(
                    "flex flex-col items-center gap-3 rounded-xl border p-8 transition-all",
                    orgPath === "individual" ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50"
                  )}
                >
                  <User className="h-8 w-8 text-primary" />
                  <div className="text-center">
                    <p className="font-semibold text-foreground">For Myself</p>
                    <p className="mt-1 text-xs text-muted-foreground">Solo use — skip company setup</p>
                  </div>
                </button>
                <button
                  onClick={() => setOrgPath("business")}
                  className={cn(
                    "flex flex-col items-center gap-3 rounded-xl border p-8 transition-all",
                    orgPath === "business" ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50"
                  )}
                >
                  <Building className="h-8 w-8 text-primary" />
                  <div className="text-center">
                    <p className="font-semibold text-foreground">For a Business</p>
                    <p className="mt-1 text-xs text-muted-foreground">Team, compliance, integrations</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 2 && orgPath === "business" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Company Information</h2>
              <Input label="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Your company name" />
              <Textarea label="Description" value={companyDesc} onChange={(e) => setCompanyDesc(e.target.value)} placeholder="Briefly describe your business..." rows={3} />
            </div>
          )}

          {step === 2 && orgPath === "individual" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Your Information</h2>
              <Input label="Your Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Your name" />
              <Textarea label="What do you want to call people about?" value={companyDesc} onChange={(e) => setCompanyDesc(e.target.value)} placeholder="e.g. Confirm bookings, follow up with clients..." rows={3} />
            </div>
          )}

          {step === 3 && orgPath === "business" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Choose Your Industry</h2>
              <p className="text-sm text-muted-foreground">This helps us configure templates and compliance settings for your use case</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(Object.keys(VERTICAL_LABELS) as OrgVertical[]).map((v) => (
                  <button
                    key={v}
                    onClick={() => setVertical(v)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border p-5 text-center transition-all",
                      vertical === v
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className={cn("text-muted-foreground", vertical === v && "text-primary")}>
                      {verticalIcons[v]}
                    </div>
                    <p className="text-sm font-medium text-foreground">{VERTICAL_LABELS[v]}</p>
                    <p className="text-xs text-muted-foreground">{VERTICAL_DESCRIPTIONS[v]}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {((step === 4 && orgPath === "business") || (step === 3 && orgPath === "individual")) && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Configure Your First Agent</h2>
              <Input label="Agent Name" value={agentName} onChange={(e) => setAgentName(e.target.value)} placeholder="e.g. Attendance Confirmer" />
              <Textarea label="Call Script Template" value={scriptTemplate} onChange={(e) => setScriptTemplate(e.target.value)} hint="Use {{variable_name}} for dynamic content" rows={4} />
              <Textarea label="System Prompt" value={systemPrompt} onChange={(e) => setSystemPrompt(e.target.value)} rows={3} />
              <div className="grid grid-cols-2 gap-4">
                <Select label="Voice" options={Object.entries(VOICE_LABELS).map(([v, l]) => ({ value: v, label: l }))} value={voice} onChange={(e) => setVoice(e.target.value as AgentVoice)} />
                <Select label="Personality" options={Object.entries(PERSONALITY_LABELS).map(([v, l]) => ({ value: v, label: l }))} value={personality} onChange={(e) => setPersonality(e.target.value as AgentPersonality)} />
              </div>
            </div>
          )}

          {step === 5 && orgPath === "business" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Integrations & Settings</h2>
              <Switch checked={webhookMode} onCheckedChange={setWebhookMode} label="Push data to external webhook" description="Otherwise, data is stored internally in Ringcue" />
              {webhookMode && (
                <Input label="Webhook URL" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="https://..." />
              )}
              <div className="grid grid-cols-3 gap-4">
                <Input label="Start Time" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                <Input label="End Time" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                <Select label="Timezone" options={TIMEZONES.map((tz) => ({ value: tz, label: tz }))} value={timezone} onChange={(e) => setTimezone(e.target.value)} />
              </div>
              <Switch checked={consent} onCheckedChange={setConsent} label="Require recording consent disclosure" description="Recommended for financial services and regulated industries" />
            </div>
          )}

          {step === 6 && orgPath === "business" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Invite Your Team</h2>
              <p className="text-sm text-muted-foreground">Add team members who will manage agents and view call data</p>
              <div className="flex gap-3">
                <Input placeholder="colleague@company.com" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} className="flex-1" />
                <Select options={[{ value: "admin", label: "Admin" }, { value: "viewer", label: "Viewer" }]} value={inviteRole} onChange={(e) => setInviteRole(e.target.value as OrgMemberRole)} className="w-28" />
                <Button variant="outline" onClick={addInvite}><UserPlus className="h-4 w-4" /></Button>
              </div>
              {invites.length > 0 && (
                <div className="space-y-2">
                  {invites.map((inv, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-foreground">{inv.email}</span>
                        <Badge variant={inv.role === "admin" ? "info" : "default"}>{inv.role}</Badge>
                      </div>
                      <button onClick={() => setInvites(invites.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-foreground">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        {step > 1 ? (
          <Button variant="outline" onClick={back}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Button>
        ) : (
          <div />
        )}
        <div className="flex gap-3">
          {step === steps.length && (
            <Button variant="ghost" onClick={complete}>Skip</Button>
          )}
          {step < steps.length ? (
            <Button variant="primary" onClick={next} disabled={(step === 1 && !orgPath) || (step === 3 && orgPath === "business" && !vertical)}>
              Next <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button variant="primary" onClick={complete}>
              <Check className="h-4 w-4 mr-1" /> Complete Setup
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
