// ============================================================
// Core domain types for Ringcue - AI Proactive Outreach Platform
// ============================================================

// --- Enums ---

export type OrgVertical = 'event' | 'food_delivery' | 'banking' | 'ticketing' | 'custom';

export type OrgType = 'individual' | 'business';

export type PlanTier = 'free' | 'starter' | 'professional' | 'enterprise';

export type Channel = 'voice' | 'sms' | 'email' | 'whatsapp';

export type CampaignStatus = 'draft' | 'scheduled' | 'running' | 'completed' | 'paused';

export type InviteStatus = 'pending' | 'accepted' | 'revoked' | 'expired';

export type MessageStatus = 'queued' | 'sent' | 'delivered' | 'failed' | 'read';

export type OrgMemberRole = 'owner' | 'admin' | 'viewer';

export type DataResidencyMode = 'shared' | 'dedicated';

export type IntegrationType = 'webhook' | 'database' | 'none';

export type TaskStatus = 'queued' | 'dialing' | 'in_progress' | 'completed' | 'failed' | 'cancelled';

export type TaskType =
  | 'confirm_attendance'
  | 'parking_query'
  | 'session_reminder'
  | 'delay_notification'
  | 'refund_or_wait'
  | 'fraud_verification'
  | 'identity_verification'
  | 'card_activation'
  | 'event_reminder'
  | 'directions_offer'
  | 'upgrade_offer'
  | 'custom';

export type CallOutcome =
  | 'answered_human'
  | 'answered_voicemail'
  | 'no_answer'
  | 'busy'
  | 'failed_technical'
  | 'answered_immediate_hangup';

export type CallStatus = 'queued' | 'ringing' | 'in_progress' | 'completed' | 'failed' | 'no_answer' | 'busy';

export type Speaker = 'agent' | 'customer';

export type AgentVoice = 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';

export type AgentPersonality = 'professional' | 'friendly' | 'empathetic' | 'assertive' | 'casual';

// --- Core Entities ---

export interface Org {
  id: string;
  name: string;
  type: OrgType;
  vertical: OrgVertical;
  planTier: PlanTier;
  concurrencyLimit: number;
  dataResidencyMode: DataResidencyMode;
  businessHoursStart: string; // HH:mm format
  businessHoursEnd: string;
  timezone: string;
  complianceCallRecordingConsent: boolean;
  logoUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  createdAt: Date;
}

export interface OrgMember {
  id: string;
  orgId: string;
  userId: string;
  role: OrgMemberRole;
  user?: User;
  org?: Org;
  joinedAt: Date;
}

export interface Integration {
  id: string;
  orgId: string;
  type: IntegrationType;
  name: string;
  configEncrypted: string | null;
  isActive: boolean;
  lastTestedAt: Date | null;
  createdAt: Date;
}

// --- Agent (the AI calling agent, configured per org/use case) ---

export interface Agent {
  id: string;
  orgId: string;
  name: string;
  description: string;
  vertical: OrgVertical;
  taskType: TaskType;
  voice: AgentVoice;
  personality: AgentPersonality;
  scriptTemplate: string;
  systemPrompt: string;
  variables: AgentVariable[];
  isActive: boolean;
  maxRetries: number;
  retryIntervalMinutes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AgentVariable {
  key: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'date';
  required: boolean;
  defaultValue?: string;
}

// --- Customer ---

export interface Customer {
  id: string;
  orgId: string;
  name: string;
  phone: string; // E.164 format
  email: string | null;
  metadata: Record<string, unknown>;
  createdAt: Date;
}

// --- Task ---

export interface Task {
  id: string;
  orgId: string;
  agentId: string;
  customerId: string;
  taskType: TaskType;
  contextData: Record<string, unknown>;
  status: TaskStatus;
  priority: number;
  campaignId: string | null;
  scheduledAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  customer?: Customer;
  agent?: Agent;
  calls?: Call[];
}

// --- Call ---

export interface Call {
  id: string;
  taskId: string;
  orgId: string;
  twilioCallSid: string | null;
  status: CallStatus;
  outcome: CallOutcome | null;
  startedAt: Date | null;
  answeredAt: Date | null;
  endedAt: Date | null;
  durationSeconds: number | null;
  retryCount: number;
  recordingUrl: string | null;
  createdAt: Date;
  transcripts?: CallTranscript[];
  outcomeData?: CallOutcomeData;
}

export interface CallTranscript {
  id: string;
  callId: string;
  orgId: string;
  turnIndex: number;
  speaker: Speaker;
  text: string;
  timestamp: Date;
}

export interface CallOutcomeData {
  id: string;
  callId: string;
  orgId: string;
  outcomeType: string;
  structuredData: Record<string, unknown>;
}

// --- API Request/Response Types ---

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  org: Org | null;
  memberships: OrgMember[];
}

export interface CreateOrgRequest {
  name: string;
  vertical: OrgVertical;
  businessHoursStart: string;
  businessHoursEnd: string;
  timezone: string;
  complianceCallRecordingConsent: boolean;
}

export interface InviteMemberRequest {
  email: string;
  role: OrgMemberRole;
}

export interface CreateAgentRequest {
  name: string;
  description: string;
  vertical: OrgVertical;
  taskType: TaskType;
  voice: AgentVoice;
  personality: AgentPersonality;
  scriptTemplate: string;
  systemPrompt: string;
  variables: AgentVariable[];
  maxRetries: number;
  retryIntervalMinutes: number;
}

export interface CreateTaskRequest {
  agentId: string;
  customerId: string;
  taskType: TaskType;
  contextData: Record<string, unknown>;
  priority?: number;
  scheduledAt?: string;
}

export interface ImportCustomersRequest {
  customers: Array<{
    name: string;
    phone: string;
    email?: string;
    metadata?: Record<string, unknown>;
  }>;
}

// --- Dashboard / Analytics Types ---

export interface CallAnalytics {
  totalCalls: number;
  answeredCalls: number;
  noAnswerCalls: number;
  busyCalls: number;
  failedCalls: number;
  voicemailCalls: number;
  averageDurationSeconds: number;
  answerRate: number;
  outcomeBreakdown: Record<string, number>;
}

export interface DashboardStats {
  totalAgents: number;
  activeAgents: number;
  totalCustomers: number;
  totalTasks: number;
  pendingTasks: number;
  completedTasks: number;
  analytics: CallAnalytics;
}

// --- Script Template Types ---

export interface ScriptTemplate {
  id: string;
  vertical: OrgVertical;
  name: string;
  description: string;
  template: string;
  variables: AgentVariable[];
  systemPrompt: string;
}

// --- Onboarding State ---

export interface OnboardingState {
  step: number;
  totalSteps: number;
  orgCreated: boolean;
  verticalSelected: boolean;
  agentConfigured: boolean;
  integrationConfigured: boolean;
  teamInvited: boolean;
}

// --- Auth Context ---

export interface AuthState {
  user: User | null;
  org: Org | null;
  memberships: OrgMember[];
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// --- API Error ---

export interface ApiError {
  message: string;
  code: string;
  status: number;
  details?: Record<string, string[]>;
}

// --- Pagination ---

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// --- Campaign ---

export interface Campaign {
  id: string;
  orgId: string;
  name: string;
  channel: Channel;
  agentId: string | null;
  status: CampaignStatus;
  customerCount: number;
  scheduledAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  agent?: Agent;
}

export interface CreateCampaignRequest {
  name: string;
  channel: Channel;
  agentId?: string;
  customerIds: string[];
  scheduledAt?: string;
}

// --- Audit Log ---

export interface AuditLogEntry {
  id: string;
  orgId: string;
  actorUserId: string;
  actorName: string;
  action: string;
  targetType: string;
  targetId: string | null;
  metadata: Record<string, unknown>;
  createdAt: Date;
}

// --- Org Invite ---

export interface OrgInvite {
  id: string;
  orgId: string;
  email: string;
  role: OrgMemberRole;
  token: string;
  status: InviteStatus;
  invitedBy: string;
  createdAt: Date;
  expiresAt: Date;
}

// --- Link Tracking ---

export interface TrackedLink {
  id: string;
  orgId: string;
  campaignId: string | null;
  customerId: string | null;
  destinationUrl: string;
  shortToken: string;
  clickCount: number;
  createdAt: Date;
}

export interface LinkClick {
  id: string;
  trackedLinkId: string;
  clickedAt: Date;
  deviceType: string | null;
}

// --- Outbound Messages ---

export interface OutboundMessage {
  id: string;
  orgId: string;
  campaignId: string | null;
  taskId: string | null;
  customerId: string;
  channel: Channel;
  providerMessageId: string | null;
  status: MessageStatus;
  sentAt: Date | null;
  deliveredAt: Date | null;
  failedReason: string | null;
}

// --- Do Not Contact ---

export interface DoNotContact {
  orgId: string;
  customerPhoneOrEmail: string;
  channel: Channel;
  optedOutAt: Date;
}

// --- Changelog ---

export interface ChangelogEntry {
  version: string;
  date: string;
  items: Array<{
    tag: 'new' | 'improved' | 'fixed';
    text: string;
  }>;
}
