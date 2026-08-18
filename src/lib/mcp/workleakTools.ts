import type { MCPToolDefinition, ToolExecutionContext, ToolExecutionResult } from "../../types/mcp";

export const workleakTools: Array<{
  definition: MCPToolDefinition;
  execute: (args: Record<string, unknown>, context: ToolExecutionContext) => Promise<ToolExecutionResult>;
}> = [
  {
    definition: {
      name: "workleak_detect_friction",
      category: "workleak",
      displayName: "WorkFlowLeak Detect Friction",
      description: "Scans ticket or workflow telemetry and identifies friction signals, wait times, and handoffs.",
      parameters: {
        targetId: { type: "string", description: "Ticket ID, meeting ID, or PR ID to analyze", required: true },
        sourceType: { type: "string", description: "Source type: tickets, meetings, or pullRequests", required: false, enum: ["tickets", "meetings", "pullRequests"] },
      },
      riskLevel: "LOW",
      requiresPermission: "read:analytics",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const targetId = String(args.targetId ?? "REQ-4921");
      return {
        ok: true,
        data: {
          signalId: `sig-${targetId}`,
          targetId,
          frictionCategory: "Long wait time",
          fingerprint: "Approval Black Hole",
          waitingHours: 72,
          handoffsCount: 4,
          similarCasesCount: 31,
          severity: "High",
          confidence: 91,
          detectedBottleneck: "Ticket routed to standard manager queue instead of IT Access Team fast-lane.",
        },
        systemMessage: `Friction detected on ${targetId}: 72h wait, 4 handoffs, 91% confidence.`,
        isSimulated: true,
      };
    },
  },
  {
    definition: {
      name: "workleak_get_root_cause",
      category: "workleak",
      displayName: "WorkFlowLeak Get Root Cause",
      description: "Performs systemic root cause analysis on a friction signal, identifying contributing bottlenecks.",
      parameters: {
        signalId: { type: "string", description: "Friction Signal ID to investigate", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "read:analytics",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const signalId = String(args.signalId ?? "sig-REQ-4921");
      return {
        ok: true,
        data: {
          analysisId: `rc-${signalId}`,
          signalId,
          primaryRootCause: "Manual approval routing without dynamic policy-based access rules.",
          confidence: 91,
          contributingFactors: [
            "4 sequential ownership reassignments across IT helpdesk tiers",
            "18-hour delay in manager inbox before manual delegation",
            "31 other requests experienced identical routing delays in the past 30 days",
          ],
          affectedTeams: ["IT Operations", "Engineering", "Security"],
          recommendedFix: "Automate VPN request routing: bypass Tier-1 triage and assign directly to IT Access Team.",
        },
        systemMessage: `Root cause identified with 91% confidence: Manual approval routing bottleneck.`,
        isSimulated: true,
      };
    },
  },
  {
    definition: {
      name: "workleak_calculate_impact",
      category: "workleak",
      displayName: "WorkFlowLeak Calculate Impact",
      description: "Calculates the employee hours recovered, financial savings, and EX score gain for a proposed resolution.",
      parameters: {
        resolutionType: { type: "string", description: "Proposed fix type", required: true },
        affectedUsers: { type: "number", description: "Estimated number of impacted employees", required: false, default: 31 },
      },
      riskLevel: "LOW",
      requiresPermission: "read:analytics",
      isSimulatedDefault: true,
    },
    execute: async () => {
      return {
        ok: true,
        data: {
          resolutionTimeBefore: "72 hours",
          resolutionTimeAfter: "12 hours",
          handoffsBefore: 4,
          handoffsAfter: 1,
          employeeHoursRecoveredMonthly: 94,
          projectedMonthlySavings: 8930,
          exScoreJump: 14, // 72 -> 86
          paybackDays: 1.2,
        },
        systemMessage: `Projected impact: 72h → 12h resolution, 94 employee-hours/mo recovered, EX score 72 → 86.`,
        isSimulated: true,
      };
    },
  },
  {
    definition: {
      name: "workleak_record_outcome",
      category: "workleak",
      displayName: "WorkFlowLeak Record Outcome",
      description: "Stores the verified resolution outcome in Organizational Memory to train future agent recommendations.",
      parameters: {
        actionId: { type: "string", description: "Executed action ID", required: true },
        outcomeSummary: { type: "string", description: "Outcome summary and metrics", required: true },
        success: { type: "boolean", description: "Whether the intervention succeeded", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "write:memory",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      return {
        ok: true,
        data: {
          recordedAt: new Date().toISOString(),
          actionId: args.actionId,
          memoryPatternKey: "vpn_manual_approval_routing",
          success: args.success ?? true,
          status: "persisted_in_organizational_memory",
        },
        systemMessage: "Outcome successfully registered in Organizational Memory.",
        isSimulated: true,
      };
    },
  },
];
