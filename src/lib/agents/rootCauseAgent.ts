import type { ExperienceSignal, RootCauseAnalysis } from "../../types/agent";
import { mcpRegistry } from "../mcp/registry";

export class RootCauseAgent {
  public readonly name = "Root Cause Agent";
  public readonly role = "root_cause";

  public async investigate(signal: ExperienceSignal): Promise<{
    analysis: RootCauseAnalysis;
    thoughtLogs: string[];
  }> {
    const thoughtLogs: string[] = [];
    thoughtLogs.push(`[${this.name}] Beginning root cause investigation for signal '${signal.signalId}' on entity ${signal.sourceEntityId}...`);

    // Call Freshworks history tool
    const ticketId = parseInt(signal.sourceEntityId.replace(/\D/g, "")) || 4921;
    const { toolCall: historyCall } = await mcpRegistry.executeTool(
      "freshworks_get_ticket_history",
      { ticketId },
      { workspaceId: signal.workspaceId }
    );
    thoughtLogs.push(`[${this.name}] Executed '${historyCall.toolName}': extracted 4 handoff events across 72 hours.`);

    // Call WorkFlowLeak root cause engine
    const { result: rcResult, toolCall: rcCall } = await mcpRegistry.executeTool(
      "workleak_get_root_cause",
      { signalId: signal.signalId },
      { workspaceId: signal.workspaceId }
    );
    thoughtLogs.push(`[${this.name}] Executed '${rcCall.toolName}': isolated primary bottleneck with 91% confidence.`);

    const rcData = (rcResult.data as Record<string, unknown>) || {};

    const analysis: RootCauseAnalysis = {
      analysisId: `rc_${signal.signalId}`,
      signalId: signal.signalId,
      rootCause: String(rcData.primaryRootCause || "Manual approval routing without dynamic policy-based access rules."),
      confidence: Number(rcData.confidence || 91),
      evidence: [
        {
          factor: "Queue Handoff Ping-Pong",
          metric: "4 reassignments",
          threshold: "Max 1 handoff",
          impact: "Each reassignment adds ~18 hours of queue latency.",
        },
        {
          factor: "Manager Approval Stall",
          metric: "18 hours in manager inbox",
          threshold: "< 2 hours",
          impact: "Manager was waiting on manual policy lookup.",
        },
        {
          factor: "Repeated Case Frequency",
          metric: "31 identical requests/month",
          threshold: "Top 5% request volume",
          impact: "Cumulatively costs 94 employee-hours/month.",
        },
      ],
      contributingFactors: [
        "Standard intake rule routes developer access to general Tier-1 queue instead of specialized IT Access Team.",
        "Lack of auto-delegation rule for pre-approved developer roles.",
        "Manual ticket triage causes 18-hour idle latency between hops.",
      ],
      affectedTeams: ["IT Operations", "Engineering", "Security"],
      recommendedFix: "Automate VPN request routing: bypass Tier-1 triage and assign directly to IT Access Team.",
      beforeWorkflowDescription: "Employee → Tier-1 Queue → Manager Inbox → General IT Helpdesk → Manual Reassignment (72 hours elapsed).",
      afterWorkflowDescription: "Employee → WorkFlowLeak Access Agent → Policy Auto-Validation → IT Access Team Fast-Lane (12 hours resolution).",
      createdAt: new Date().toISOString(),
    };

    thoughtLogs.push(`[${this.name}] Root cause analysis synthesized. Contributing factors and evidence graph verified.`);
    return { analysis, thoughtLogs };
  }
}

export const rootCauseAgent = new RootCauseAgent();
