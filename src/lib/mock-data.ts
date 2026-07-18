import type {
  User,
  Org,
  OrgMember,
  Agent,
  Customer,
  Task,
  Call,
  CallTranscript,
  DashboardStats,
  CallAnalytics,
  Campaign,
  AuditLogEntry,
  TrackedLink,
} from "@/types";

const NOW = new Date();

export const MOCK_USER: User = {
  id: "usr-001",
  email: "demo@ringcue.ai",
  name: "Alex Chen",
  avatarUrl: null,
  createdAt: new Date("2024-01-15"),
};

export const MOCK_ORG: Org = {
  id: "org-001",
  name: "TechConf 2026",
  type: "business",
  vertical: "event",
  planTier: "professional",
  concurrencyLimit: 100,
  dataResidencyMode: "shared",
  businessHoursStart: "09:00",
  businessHoursEnd: "18:00",
  timezone: "America/New_York",
  complianceCallRecordingConsent: false,
  logoUrl: null,
  createdAt: new Date("2024-01-15"),
  updatedAt: NOW,
};

export const MOCK_MEMBERS: OrgMember[] = [
  { id: "mem-001", orgId: "org-001", userId: "usr-001", role: "owner", joinedAt: new Date("2024-01-15") },
  {
    id: "mem-002",
    orgId: "org-001",
    userId: "usr-002",
    role: "admin",
    joinedAt: new Date("2024-02-01"),
    user: { id: "usr-002", email: "sarah@ringcue.ai", name: "Sarah Kim", avatarUrl: null, createdAt: new Date("2024-02-01") },
  },
  {
    id: "mem-003",
    orgId: "org-001",
    userId: "usr-003",
    role: "viewer",
    joinedAt: new Date("2024-03-10"),
    user: { id: "usr-003", email: "mike@ringcue.ai", name: "Mike Johnson", avatarUrl: null, createdAt: new Date("2024-03-10") },
  },
];

export const MOCK_AGENTS: Agent[] = [
  {
    id: "agt-001",
    orgId: "org-001",
    name: "Attendance Confirmer",
    description: "Confirms attendance for tech conference attendees",
    vertical: "event",
    taskType: "confirm_attendance",
    voice: "nova",
    personality: "friendly",
    scriptTemplate:
      "Hi {{name}}, this is calling on behalf of TechConf 2026 to confirm your attendance on July 25th. Can you confirm you'll be attending?",
    systemPrompt:
      "You are a friendly event coordinator. Be concise, confirm attendance, ask about parking and dietary needs.",
    variables: [
      { key: "event_name", label: "Event Name", type: "string", required: true, defaultValue: "TechConf 2026" },
      { key: "event_date", label: "Event Date", type: "date", required: true },
    ],
    isActive: true,
    maxRetries: 3,
    retryIntervalMinutes: 30,
    createdAt: new Date("2024-01-20"),
    updatedAt: NOW,
  },
  {
    id: "agt-002",
    orgId: "org-001",
    name: "Parking Coordinator",
    description: "Handles parking queries and assignments for events",
    vertical: "event",
    taskType: "parking_query",
    voice: "alloy",
    personality: "professional",
    scriptTemplate:
      "Hi {{name}}, I'm calling about parking for {{event_name}}. We have {{parking_type}} parking available. Would you like to reserve a spot?",
    systemPrompt:
      "You are a parking coordinator. Provide clear directions and options. Be efficient.",
    variables: [
      { key: "event_name", label: "Event Name", type: "string", required: true },
      { key: "parking_type", label: "Parking Type", type: "string", required: true, defaultValue: "standard" },
    ],
    isActive: true,
    maxRetries: 2,
    retryIntervalMinutes: 60,
    createdAt: new Date("2024-01-22"),
    updatedAt: NOW,
  },
  {
    id: "agt-003",
    orgId: "org-001",
    name: "Session Reminder",
    description: "Reminds attendees about upcoming sessions they registered for",
    vertical: "event",
    taskType: "session_reminder",
    voice: "shimmer",
    personality: "casual",
    scriptTemplate:
      "Hey {{name}}! Quick reminder that {{session_name}} starts at {{session_time}} in {{room}}. See you there!",
    systemPrompt:
      "You are a casual but informative session reminder bot. Keep it brief and friendly.",
    variables: [
      { key: "session_name", label: "Session Name", type: "string", required: true },
      { key: "session_time", label: "Session Time", type: "string", required: true },
      { key: "room", label: "Room", type: "string", required: true },
    ],
    isActive: false,
    maxRetries: 1,
    retryIntervalMinutes: 15,
    createdAt: new Date("2024-02-05"),
    updatedAt: NOW,
  },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: "cst-001", orgId: "org-001", name: "Jane Smith", phone: "+14155551234", email: "jane@example.com", metadata: { ticketType: "VIP" }, createdAt: new Date("2024-02-01") },
  { id: "cst-002", orgId: "org-001", name: "Bob Wilson", phone: "+14155555678", email: "bob@example.com", metadata: { ticketType: "General" }, createdAt: new Date("2024-02-02") },
  { id: "cst-003", orgId: "org-001", name: "Carol Davis", phone: "+14155559012", email: "carol@example.com", metadata: { ticketType: "VIP" }, createdAt: new Date("2024-02-03") },
  { id: "cst-004", orgId: "org-001", name: "Dan Brown", phone: "+14155553456", email: null, metadata: { ticketType: "General" }, createdAt: new Date("2024-02-04") },
  { id: "cst-005", orgId: "org-001", name: "Eve Martinez", phone: "+14155557890", email: "eve@example.com", metadata: { ticketType: "Speaker" }, createdAt: new Date("2024-02-05") },
];

export const MOCK_TASKS: Task[] = [
  {
    id: "tsk-001", orgId: "org-001", agentId: "agt-001", customerId: "cst-001",
    taskType: "confirm_attendance", contextData: { event_name: "TechConf 2026", event_date: "2026-07-25" },
    status: "completed", priority: 1, campaignId: "cmp-001", scheduledAt: null, completedAt: new Date("2024-02-10"),
    createdAt: new Date("2024-02-08"), customer: MOCK_CUSTOMERS[0], agent: MOCK_AGENTS[0],
  },
  {
    id: "tsk-002", orgId: "org-001", agentId: "agt-001", customerId: "cst-002",
    taskType: "confirm_attendance", contextData: { event_name: "TechConf 2026", event_date: "2026-07-25" },
    status: "in_progress", priority: 1, campaignId: "cmp-001", scheduledAt: null, completedAt: null,
    createdAt: new Date("2024-02-08"), customer: MOCK_CUSTOMERS[1], agent: MOCK_AGENTS[0],
  },
  {
    id: "tsk-003", orgId: "org-001", agentId: "agt-001", customerId: "cst-003",
    taskType: "confirm_attendance", contextData: { event_name: "TechConf 2026", event_date: "2026-07-25" },
    status: "queued", priority: 2, campaignId: "cmp-001", scheduledAt: new Date("2024-02-12"),  completedAt: null,
    createdAt: new Date("2024-02-08"), customer: MOCK_CUSTOMERS[2], agent: MOCK_AGENTS[0],
  },
  {
    id: "tsk-004", orgId: "org-001", agentId: "agt-002", customerId: "cst-004",
    taskType: "parking_query", contextData: { event_name: "TechConf 2026", parking_type: "VIP" },
    status: "failed", priority: 0, campaignId: null, scheduledAt: null, completedAt: null,
    createdAt: new Date("2024-02-09"), customer: MOCK_CUSTOMERS[3], agent: MOCK_AGENTS[1],
  },
  {
    id: "tsk-005", orgId: "org-001", agentId: "agt-001", customerId: "cst-005",
    taskType: "confirm_attendance", contextData: { event_name: "TechConf 2026", event_date: "2026-07-25" },
    status: "queued", priority: 1, campaignId: "cmp-001", scheduledAt: null, completedAt: null,
    createdAt: new Date("2024-02-10"), customer: MOCK_CUSTOMERS[4], agent: MOCK_AGENTS[0],
  },
];

export const MOCK_CALLS: Call[] = [
  {
    id: "call-001", taskId: "tsk-001", orgId: "org-001", twilioCallSid: "CA123",
    status: "completed", outcome: "answered_human",
    startedAt: new Date("2024-02-10T10:00:00"), answeredAt: new Date("2024-02-10T10:00:15"),
    endedAt: new Date("2024-02-10T10:02:30"), durationSeconds: 150,
    retryCount: 0, recordingUrl: null, createdAt: new Date("2024-02-10T10:00:00"),
  },
  {
    id: "call-002", taskId: "tsk-002", orgId: "org-001", twilioCallSid: "CA124",
    status: "in_progress", outcome: null,
    startedAt: new Date("2024-02-10T10:05:00"), answeredAt: new Date("2024-02-10T10:05:12"),
    endedAt: null, durationSeconds: null,
    retryCount: 0, recordingUrl: null, createdAt: new Date("2024-02-10T10:05:00"),
  },
  {
    id: "call-003", taskId: "tsk-004", orgId: "org-001", twilioCallSid: "CA125",
    status: "completed", outcome: "no_answer",
    startedAt: new Date("2024-02-10T10:10:00"), answeredAt: null,
    endedAt: new Date("2024-02-10T10:10:30"), durationSeconds: 30,
    retryCount: 1, recordingUrl: null, createdAt: new Date("2024-02-10T10:10:00"),
  },
  {
    id: "call-004", taskId: "tsk-004", orgId: "org-001", twilioCallSid: "CA126",
    status: "completed", outcome: "busy",
    startedAt: new Date("2024-02-10T10:45:00"), answeredAt: null,
    endedAt: new Date("2024-02-10T10:45:10"), durationSeconds: 10,
    retryCount: 2, recordingUrl: null, createdAt: new Date("2024-02-10T10:45:00"),
  },
];

export const MOCK_TRANSCRIPTS: CallTranscript[] = [
  { id: "tr-001", callId: "call-001", orgId: "org-001", turnIndex: 0, speaker: "agent", text: "Hi Jane! This is calling on behalf of TechConf 2026 to confirm your attendance on July 25th. Can you confirm you'll be attending?", timestamp: new Date("2024-02-10T10:00:15") },
  { id: "tr-002", callId: "call-001", orgId: "org-001", turnIndex: 1, speaker: "customer", text: "Yes, I'll definitely be there! I'm really looking forward to it.", timestamp: new Date("2024-02-10T10:00:25") },
  { id: "tr-003", callId: "call-001", orgId: "org-001", turnIndex: 2, speaker: "agent", text: "Wonderful! Will you need parking information for the venue?", timestamp: new Date("2024-02-10T10:00:30") },
  { id: "tr-004", callId: "call-001", orgId: "org-001", turnIndex: 3, speaker: "customer", text: "Yes please, that would be helpful.", timestamp: new Date("2024-02-10T10:00:38") },
  { id: "tr-005", callId: "call-001", orgId: "org-001", turnIndex: 4, speaker: "agent", text: "Great! Parking is available at the North Garage, just two blocks from the main entrance. I'll send a confirmation with all the details. Thank you, Jane!", timestamp: new Date("2024-02-10T10:00:45") },
  { id: "tr-006", callId: "call-002", orgId: "org-001", turnIndex: 0, speaker: "agent", text: "Hi Bob! This is calling on behalf of TechConf 2026 to confirm your attendance on July 25th. Can you confirm you'll be attending?", timestamp: new Date("2024-02-10T10:05:12") },
  { id: "tr-007", callId: "call-002", orgId: "org-001", turnIndex: 1, speaker: "customer", text: "Oh hi, yes I think so. Let me check my calendar real quick...", timestamp: new Date("2024-02-10T10:05:20") },
];

export const MOCK_ANALYTICS: CallAnalytics = {
  totalCalls: 156,
  answeredCalls: 98,
  noAnswerCalls: 32,
  busyCalls: 14,
  failedCalls: 4,
  voicemailCalls: 8,
  averageDurationSeconds: 127,
  answerRate: 0.628,
  outcomeBreakdown: {
    answered_human: 98,
    answered_voicemail: 8,
    no_answer: 32,
    busy: 14,
    failed_technical: 4,
    answered_immediate_hangup: 0,
  },
};

export const MOCK_DASHBOARD_STATS: DashboardStats = {
  totalAgents: 3,
  activeAgents: 2,
  totalCustomers: 5,
  totalTasks: 5,
  pendingTasks: 2,
  completedTasks: 1,
  analytics: MOCK_ANALYTICS,
};

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: "cmp-001",
    orgId: "org-001",
    name: "TechConf Attendance Confirmation",
    channel: "voice",
    agentId: "agt-001",
    status: "running",
    customerCount: 3,
    scheduledAt: null,
    completedAt: null,
    createdAt: new Date("2024-02-08"),
  },
  {
    id: "cmp-002",
    orgId: "org-001",
    name: "VIP Parking Assignments",
    channel: "voice",
    agentId: "agt-002",
    status: "draft",
    customerCount: 0,
    scheduledAt: new Date("2024-02-15"),
    completedAt: null,
    createdAt: new Date("2024-02-10"),
  },
  {
    id: "cmp-003",
    orgId: "org-001",
    name: "Post-Event Survey SMS",
    channel: "sms",
    agentId: null,
    status: "scheduled",
    customerCount: 5,
    scheduledAt: new Date("2024-07-26"),
    completedAt: null,
    createdAt: new Date("2024-02-11"),
  },
];

export const MOCK_AUDIT_LOG: AuditLogEntry[] = [
  { id: "aud-001", orgId: "org-001", actorUserId: "usr-001", actorName: "Alex Chen", action: "created_agent", targetType: "agent", targetId: "agt-001", metadata: { agentName: "Attendance Confirmer" }, createdAt: new Date("2024-01-20T09:00:00") },
  { id: "aud-002", orgId: "org-001", actorUserId: "usr-001", actorName: "Alex Chen", action: "invited_member", targetType: "user", targetId: "usr-002", metadata: { email: "sarah@ringcue.ai", role: "admin" }, createdAt: new Date("2024-02-01T10:00:00") },
  { id: "aud-003", orgId: "org-001", actorUserId: "usr-001", actorName: "Alex Chen", action: "created_campaign", targetType: "campaign", targetId: "cmp-001", metadata: { name: "TechConf Attendance Confirmation" }, createdAt: new Date("2024-02-08T11:30:00") },
  { id: "aud-004", orgId: "org-001", actorUserId: "usr-002", actorName: "Sarah Kim", action: "imported_customers", targetType: "customer", targetId: null, metadata: { count: 5 }, createdAt: new Date("2024-02-08T14:00:00") },
  { id: "aud-005", orgId: "org-001", actorUserId: "usr-001", actorName: "Alex Chen", action: "updated_integration", targetType: "integration", targetId: null, metadata: { field: "business_hours", from: "08:00-17:00", to: "09:00-18:00" }, createdAt: new Date("2024-02-09T09:15:00") },
  { id: "aud-006", orgId: "org-001", actorUserId: "usr-001", actorName: "Alex Chen", action: "started_campaign", targetType: "campaign", targetId: "cmp-001", metadata: { customerCount: 3 }, createdAt: new Date("2024-02-10T10:00:00") },
];

export const MOCK_TRACKED_LINKS: TrackedLink[] = [
  { id: "lnk-001", orgId: "org-001", campaignId: "cmp-001", customerId: "cst-001", destinationUrl: "https://techconf2026.com/confirm?id=cst-001", shortToken: "x7Kp2", clickCount: 1, createdAt: new Date("2024-02-10T10:02:00") },
  { id: "lnk-002", orgId: "org-001", campaignId: "cmp-001", customerId: "cst-002", destinationUrl: "https://techconf2026.com/confirm?id=cst-002", shortToken: "m3Qr9", clickCount: 0, createdAt: new Date("2024-02-10T10:05:00") },
  { id: "lnk-003", orgId: "org-001", campaignId: null, customerId: "cst-003", destinationUrl: "https://techconf2026.com/parking", shortToken: "p8Yt4", clickCount: 3, createdAt: new Date("2024-02-11T08:00:00") },
];
