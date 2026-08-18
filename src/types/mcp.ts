import type { RiskLevel } from "./agent";

export type ToolCategory = "workflowleak" | "workleak" | "freshworks" | "jira" | "github" | "calendar" | "slack";

export interface MCPToolParameter {
  type: "string" | "number" | "boolean" | "object" | "array";
  description: string;
  required?: boolean;
  enum?: string[];
  default?: unknown;
}

export interface MCPToolDefinition {
  name: string;
  category: ToolCategory;
  displayName: string;
  description: string;
  parameters: Record<string, MCPToolParameter>;
  riskLevel: RiskLevel;
  requiresPermission: string;
  isSimulatedDefault: boolean;
}

export interface MCPToolCall {
  toolCallId: string;
  agentRunId?: string;
  toolName: string;
  targetSystem: ToolCategory;
  arguments: Record<string, unknown>;
  result?: ToolExecutionResult;
  status: "pending" | "running" | "success" | "error";
  timestamp: string;
  executionDurationMs?: number;
  riskLevel: RiskLevel;
  isSimulated: boolean;
}

export interface ToolExecutionResult {
  ok: boolean;
  data?: unknown;
  error?: string;
  systemMessage?: string;
  isSimulated: boolean;
}

export interface ToolExecutionContext {
  workspaceId: string;
  agentRunId?: string;
  userId?: string;
  dryRun?: boolean;
  credentials?: Record<string, string>;
}
