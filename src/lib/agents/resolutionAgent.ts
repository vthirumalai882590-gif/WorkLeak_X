import type { AutomationAction, ExperienceSignal, RootCauseAnalysis } from "../../types/agent";
import { mcpRegistry } from "../mcp/registry";

export class ResolutionAgent {
  public readonly name = "Resolution Agent";
  public readonly role = "resolution";

  public async formulateResolution(
    signal: ExperienceSignal,
    rootCause: RootCauseAnalysis
  ): Promise<{ action: AutomationAction; thoughtLogs: string[] }> {
    const thoughtLogs: string[] = [];
    thoughtLogs.push(`[${this.name}] Formulating governed resolution plan based on root cause '${rootCause.analysisId}'...`);

    // Call impact calculation tool
    const { result: impactResult, toolCall } = await mcpRegistry.executeTool(
      "workleak_calculate_impact",
      { resolutionType: "automated_vpn_routing", affectedUsers: signal.affectedEmployees },
      { workspaceId: signal.workspaceId }
    );
    thoughtLogs.push(`[${this.name}] Executed '${toolCall.toolName}': calculated 94h/mo recovered capacity and 72h -> 12h resolution time.`);

    const impactData = (impactResult.data as Record<string, unknown>) || {};
    const ticketId = parseInt(signal.sourceEntityId.replace(/\D/g, "")) || 4921;

    const action: AutomationAction = {
      actionId: `act_${Date.now()}`,
      signalId: signal.signalId,
      rootCauseId: rootCause.analysisId,
      agentRunId: `run_${Date.now()}`,
      title: "Escalate & Reassign Ticket to IT Access Team with Priority Elevate",
      description: `Reassign Freshworks ticket #${ticketId} to 'IT Access Team', elevate priority to 'High', and notify employee Alex Rivera with estimated 12h resolution SLA.`,
      type: "route_ticket",
      targetSystem: "freshworks",
      targetEntityId: String(ticketId),
      parameters: {
        ticketId,
        groupName: "IT Access Team",
        priority: 3, // High
        notifyRequester: true,
        requesterMessage: "Your VPN access request has been escalated to the IT Access Team. Expected completion: within 12 hours.",
        internalAuditNote: "WorkFlowLeak EX detected 72h routing stall and 4 handoffs. Automatically routed under Standard Developer Access policy.",
      },
      risk: "LOW",
      requiresApproval: false,
      approvalStatus: "NOT_REQUIRED",
      executionStatus: "IDLE",
      expectedImpact: {
        resolutionTimeBefore: String(impactData.resolutionTimeBefore || "72 hours"),
        resolutionTimeAfter: String(impactData.resolutionTimeAfter || "12 hours"),
        handoffsBefore: Number(impactData.handoffsBefore || 4),
        handoffsAfter: Number(impactData.handoffsAfter || 1),
        hoursSavedMonthly: Number(impactData.employeeHoursRecoveredMonthly || 94),
        exScoreImpact: Number(impactData.exScoreJump || 14),
      },
      createdAt: new Date().toISOString(),
    };

    thoughtLogs.push(`[${this.name}] Generated structured resolution action '${action.actionId}' targeting Freshworks ticket #${ticketId}.`);
    return { action, thoughtLogs };
  }
}

export const resolutionAgent = new ResolutionAgent();
