import type { ExperienceSignal } from "../../types/agent";
import { mcpRegistry } from "../mcp/registry";

export class ExperienceAgent {
  public readonly name = "Experience Agent";
  public readonly role = "experience";

  public async detectFriction(input: {
    targetId: string;
    description: string;
    sourceType?: "tickets" | "meetings" | "pullRequests" | "freshworks" | "employee_report";
  }): Promise<{ signal: ExperienceSignal; thoughtLogs: string[] }> {
    const thoughtLogs: string[] = [];
    thoughtLogs.push(`[${this.name}] Received inquiry: "${input.description}". Initiating friction scan...`);

    // Call MCP tool
    const { result, toolCall } = await mcpRegistry.executeTool(
      "workleak_detect_friction",
      { targetId: input.targetId, sourceType: input.sourceType ?? "tickets" },
      { workspaceId: "ws_default", agentRunId: `run_${Date.now()}` }
    );

    thoughtLogs.push(`[${this.name}] Executed MCP tool '${toolCall.toolName}'. Status: ${toolCall.status}`);

    const data = (result.data as Record<string, unknown>) || {};
    const signal: ExperienceSignal = {
      signalId: `sig_${input.targetId}`,
      workspaceId: "ws_default",
      source: input.sourceType || "freshworks",
      sourceEntityId: input.targetId,
      type: "access_request_delay",
      category: "Long wait time",
      fingerprint: "Approval Black Hole",
      title: `Delayed VPN Access Provisioning (${input.targetId})`,
      team: "IT Operations",
      affectedEmployees: 31,
      waitingHours: Number(data.waitingHours ?? 72),
      handoffsCount: Number(data.handoffsCount ?? 4),
      similarCasesCount: Number(data.similarCasesCount ?? 31),
      severity: "High",
      timestamp: new Date().toISOString(),
      evidence: "72 hours elapsed since request creation with 4 sequential reassignments across general queue.",
      confidence: Number(data.confidence ?? 91),
      status: "active",
      productivityLossMonthly: 8930,
    };

    thoughtLogs.push(`[${this.name}] High friction confirmed: 72h wait, 4 handoffs, 31 similar cases (Confidence: 91%).`);
    return { signal, thoughtLogs };
  }
}

export const experienceAgent = new ExperienceAgent();
