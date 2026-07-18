import type { OrgVertical, AgentVoice, AgentPersonality, ScriptTemplate, AgentVariable, Channel, CampaignStatus, ChangelogEntry } from "@/types";

export const VERTICAL_LABELS: Record<OrgVertical, string> = {
  event: "Events & Conferences",
  food_delivery: "Food Delivery",
  banking: "Banking & Finance",
  ticketing: "Ticketing",
  custom: "Custom",
};

export const VERTICAL_DESCRIPTIONS: Record<OrgVertical, string> = {
  event: "Confirm attendance, share logistics, manage RSVPs",
  food_delivery: "Notify delays, handle refund flows, delivery updates",
  banking: "Fraud verification, identity checks, card activation",
  ticketing: "Event reminders, directions, upgrade offers",
  custom: "Build your own agent for any use case",
};

export const VOICE_LABELS: Record<AgentVoice, string> = {
  alloy: "Alloy (Neutral)",
  echo: "Echo (Male)",
  fable: "Fable (British)",
  onyx: "Onyx (Deep Male)",
  nova: "Nova (Female)",
  shimmer: "Shimmer (Soft Female)",
};

export const PERSONALITY_LABELS: Record<AgentPersonality, string> = {
  professional: "Professional",
  friendly: "Friendly",
  empathetic: "Empathetic",
  assertive: "Assertive",
  casual: "Casual",
};

export const DEFAULT_SCRIPT_TEMPLATES: ScriptTemplate[] = [
  {
    id: "tpl-event-confirm",
    vertical: "event",
    name: "Event Attendance Confirmation",
    description: "Confirm attendee participation and collect logistics preferences",
    template:
      "Hi {{name}}, this is calling on behalf of {{event_name}} to confirm your attendance on {{event_date}} at {{venue}}. Can you confirm you'll be attending?",
    variables: [
      { key: "event_name", label: "Event Name", type: "string", required: true },
      { key: "event_date", label: "Event Date", type: "date", required: true },
      { key: "venue", label: "Venue", type: "string", required: true },
      { key: "parking_available", label: "Parking Available", type: "boolean", required: false, defaultValue: "true" },
    ],
    systemPrompt:
      "You are a friendly event coordinator calling to confirm attendance. Be concise and helpful. If they confirm, ask about parking needs. If they decline, thank them and mark as declined.",
  },
  {
    id: "tpl-delivery-delay",
    vertical: "food_delivery",
    name: "Delivery Delay Notification",
    description: "Notify customers about order delays and offer resolution options",
    template:
      "Hi {{name}}, I'm calling regarding your order #{{order_id}} from {{restaurant_name}}. Unfortunately, there's been a delay of approximately {{delay_minutes}} minutes. Would you like to wait for your order, or would you prefer a refund?",
    variables: [
      { key: "order_id", label: "Order ID", type: "string", required: true },
      { key: "restaurant_name", label: "Restaurant Name", type: "string", required: true },
      { key: "delay_minutes", label: "Delay (minutes)", type: "number", required: true },
      { key: "original_eta", label: "Original ETA", type: "string", required: false },
    ],
    systemPrompt:
      "You are a customer service agent for a food delivery platform. Apologize for the delay sincerely. Offer two options: wait or refund. Record their choice clearly.",
  },
  {
    id: "tpl-bank-fraud",
    vertical: "banking",
    name: "Fraud Verification",
    description: "Verify suspicious transactions with account holders",
    template:
      "Hello {{name}}, this is the fraud prevention team at {{bank_name}}. We've detected unusual activity on your account ending in {{last_four}}. For verification, can you confirm your date of birth?",
    variables: [
      { key: "bank_name", label: "Bank Name", type: "string", required: true },
      { key: "last_four", label: "Last 4 Digits", type: "string", required: true },
      { key: "transaction_amount", label: "Transaction Amount", type: "string", required: true },
      { key: "transaction_merchant", label: "Merchant", type: "string", required: true },
    ],
    systemPrompt:
      "You are a bank fraud prevention agent. CRITICAL: Never read back full account numbers, only last 4 digits. Use yes/no confirmation flows. Verify identity through DOB confirmation. Then describe the flagged transaction and ask if they authorized it. Be calm and professional.",
  },
  {
    id: "tpl-ticket-reminder",
    vertical: "ticketing",
    name: "Event Reminder & Upsell",
    description: "Remind ticket holders about upcoming events and offer upgrades",
    template:
      "Hi {{name}}, this is a friendly reminder that {{event_name}} is coming up on {{event_date}} at {{venue}}. Your seats are in {{section}}. Would you like directions to the venue or information about available upgrades?",
    variables: [
      { key: "event_name", label: "Event Name", type: "string", required: true },
      { key: "event_date", label: "Event Date", type: "date", required: true },
      { key: "venue", label: "Venue", type: "string", required: true },
      { key: "section", label: "Section/Seats", type: "string", required: true },
      { key: "upgrade_available", label: "Upgrade Available", type: "boolean", required: false, defaultValue: "false" },
    ],
    systemPrompt:
      "You are a helpful ticketing concierge. Remind them of the event, offer directions if asked. If upgrades are available, briefly mention the option without being pushy. If they want to upgrade, confirm their interest and note it for follow-up.",
  },
];

export const PLAN_LIMITS: Record<string, { concurrency: number; agents: number; customers: number }> = {
  free: { concurrency: 5, agents: 3, customers: 100 },
  starter: { concurrency: 25, agents: 10, customers: 1000 },
  professional: { concurrency: 100, agents: 50, customers: 10000 },
  enterprise: { concurrency: 500, agents: -1, customers: -1 },
};

export const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Asia/Shanghai",
  "Asia/Kolkata",
  "Australia/Sydney",
];

export function getDefaultVariablesForVertical(vertical: OrgVertical): AgentVariable[] {
  const template = DEFAULT_SCRIPT_TEMPLATES.find((t) => t.vertical === vertical);
  return template?.variables ?? [];
}

export const CHANNEL_LABELS: Record<Channel, string> = {
  voice: "Voice Call",
  sms: "SMS",
  email: "Email",
  whatsapp: "WhatsApp",
};

export const CAMPAIGN_STATUS_LABELS: Record<CampaignStatus, string> = {
  draft: "Draft",
  scheduled: "Scheduled",
  running: "Running",
  completed: "Completed",
  paused: "Paused",
};

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "v0.3.0",
    date: "Jul 18, 2026",
    items: [
      { tag: "new", text: "Campaigns — group calls under named campaigns with scheduling" },
      { tag: "new", text: "Link tracking — tracked short URLs with click analytics" },
      { tag: "new", text: "Activity audit log — full history of who did what in your org" },
      { tag: "new", text: "Individual onboarding — solo users can skip business-specific setup" },
      { tag: "new", text: "Multi-channel support — SMS, email, and WhatsApp campaign types" },
      { tag: "improved", text: "Configurable app branding via environment variables" },
      { tag: "improved", text: "Public landing page with pricing and changelog" },
    ],
  },
  {
    version: "v0.2.0",
    date: "Jul 16, 2026",
    items: [
      { tag: "new", text: "Food Delivery and Ticketing vertical templates" },
      { tag: "new", text: "Banking vertical with constrained identity-verification flow" },
      { tag: "new", text: "Data destination toggle — internal DB vs company webhook" },
      { tag: "improved", text: "Per-org concurrency limits for call scaling" },
    ],
  },
  {
    version: "v0.1.0",
    date: "Jul 14, 2026",
    items: [
      { tag: "new", text: "Core platform — Event onboarding, single-call pipeline" },
      { tag: "new", text: "AI agent builder with script templates and variable system" },
      { tag: "new", text: "Neon-backed multi-tenant storage with Row-Level Security" },
      { tag: "new", text: "Live call transcript viewer" },
      { tag: "new", text: "Analytics dashboard with outcome breakdown" },
    ],
  },
];
