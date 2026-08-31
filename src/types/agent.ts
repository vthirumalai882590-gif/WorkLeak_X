import type { LeakCategory, LeakFingerprint, Severity } from "../types";
import type { MCPToolCall } from "./mcp";

export type AgentRole =
  | "orchestrator"
  | "experience"
  | "root_cause"
  | "resolution"
  | "governance"
  | "support"
  | "workflow";

export type AgentRunStatus =
  | "pending"
  | "thinking"
  | "calling_tools"
  | "evaluating_governance"
  | "completed"
  | "failed"
  | "needs_approval";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

export type ApprovalStatus = "NOT_REQUIRED" | "PENDING" | "APPROVED" | "REJECTED";

export type ExecutionStatus = "IDLE" | "EXECUTING" | "COMPLETED" | "FAILED" | "ROLLED_BACK";

export interface ExperienceSignal {
  signalId: string;
  workspaceId: string;
  source: "tickets" | "meetings" | "pullRequests" | "freshworks" | "jira" | "github" | "slack" | "employee_report";
  sourceEntityId: string;
  type: string;
  category: LeakCategory;
  fingerprint: LeakFingerprint;
  title: string;
  team: string;
  affectedEmployees: number;
  waitingHours: number;
  handoffsCount: number;
  similarCasesCount: number;
  severity: Severity;
  timestamp: string;
  evidence: string;
  confidence: number;
  status: "active" | "investigating" | "resolved" | "ignored";
  productivityLossMonthly: number;
}

export interface RootCauseAnalysis {
  analysisId: string;
  signalId: string;
  rootCause: string;
  confidence: number;
  evidence: Array<{
    factor: string;
    metric: string;
    threshold?: string;
    impact: string;
  }>;
  contributingFactors: string[];
  affectedTeams: string[];
  recommendedFix: string;
  beforeWorkflowDescription: string;
  afterWorkflowDescription: string;
  createdAt: string;
}

export interface AutomationAction {
  actionId: string;
  signalId: string;
  rootCauseId: string;
  agentRunId: string;
  title: string;
  description: string;
  type: "route_ticket" | "escalate_ticket" | "assign_group" | "create_jira_issue" | "notify_employee" | "reassign_pr_reviewer" | "automate_workflow";
  targetSystem: "freshworks" | "jira" | "github" | "slack" | "internal";
  targetEntityId: string;
  parameters: Record<string, unknown>;
  risk: RiskLevel;
  requiresApproval: boolean;
  approvalStatus: ApprovalStatus;
  executionStatus: ExecutionStatus;
  expectedImpact: {
    resolutionTimeBefore: string;
    resolutionTimeAfter: string;
    handoffsBefore: number;
    handoffsAfter: number;
    hoursSavedMonthly: number;
    exScoreImpact: number;
  };
  result?: Record<string, unknown>;
  error?: string;
  createdAt: string;
  executedAt?: string;
}

export type CapabilityStatus = "LIVE" | "SANDBOX" | "PROJECTED" | "ROADMAP" | "UNAVAILABLE";

export interface ActionOutcome {
  outcomeId: string;
  actionId: string;
  signalId: string;
  impactType: "PROJECTED" | "MEASURED";
  projectedAt?: string;
  measuredAt?: string | null;
  measurementSource?: string;
  beforeMetrics: {
    waitingHours: number;
    handoffs: number;
    monthlyProductivityLoss: number;
    exScore: number;
  };
  afterMetrics: {
    waitingHours: number;
    handoffs: number;
    monthlyProductivityLoss: number;
    exScore: number;
  };
  improvement: {
    hoursReducedPercent: number;
    handoffsReducedPercent: number;
    hoursRecoveredMonthly: number;
    exScoreImprovement: number;
  };
  employeeImpact: string;
  businessImpact: string;
  success: boolean;
  x402Payment?: {
    protocol: string;
    network: string;
    verified: boolean;
    settled: boolean;
    transactionId: string;
    amountUSDC: number;
    assetId: number | string;
    facilitatorUrl: string;
    explorerUrl: string;
    timestamp: string;
  };
}

export interface AgentThought {
  step: number;
  agentName: string;
  timestamp: string;
  thought: string;
  toolCall?: MCPToolCall;
  toolResult?: unknown;
  status: "in_progress" | "done" | "warning";
}

export interface AgentRun {
  runId: string;
  workspaceId: string;
  userId?: string;
  agentName: string;
  agentRole: AgentRole;
  task: string;
  status: AgentRunStatus;
  input: Record<string, unknown>;
  output?: Record<string, unknown>;
  thoughts: AgentThought[];
  toolsUsed: string[];
  startTime: string;
  endTime?: string;
  error?: string;
  confidence: number;
  governanceDecision?: {
    risk: RiskLevel;
    approvedAutomatically: boolean;
    approvalRequired: boolean;
    policyReason: string;
  };
  x402Payment?: {
    protocol: string;
    network: string;
    verified: boolean;
    settled: boolean;
    transactionId: string;
    amountUSDC: number;
    assetId: number | string;
    facilitatorUrl: string;
    explorerUrl: string;
    timestamp: string;
  };
}
