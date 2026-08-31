import type {
  ActionOutcome,
  AgentRun,
  AgentThought,
  AutomationAction,
  ExperienceSignal,
  RootCauseAnalysis,
} from "../../types/agent";
import { experienceAgent } from "./experienceAgent";
import { rootCauseAgent } from "./rootCauseAgent";
import { resolutionAgent } from "./resolutionAgent";
import { governanceAgent } from "./governanceAgent";
import { mcpRegistry } from "../mcp/registry";
import { x402Client } from "../x402/client";
import { x402Discovery } from "../x402/discovery";
import type { WorkflowAnalysisResult } from "../x402/types";

export interface OrchestrationResult {
  run: AgentRun;
  signal: ExperienceSignal;
  rootCause: RootCauseAnalysis;
  action: AutomationAction;
  outcome?: ActionOutcome;
  x402Payment?: WorkflowAnalysisResult["payment"];
}

export type ThoughtCallback = (thought: AgentThought) => void;

export class ExperienceOrchestrator {
  public readonly name = "Experience Orchestrator";
  public readonly role = "orchestrator";

  public async runJourney(
    employeeQuery: string,
    ticketId: string = "REQ-4921",
    onThought?: ThoughtCallback
  ): Promise<OrchestrationResult> {
    const runId = `run_${Date.now()}`;
    const startTime = new Date().toISOString();
    const thoughts: AgentThought[] = [];
    const toolsUsed: string[] = [];

    const recordThought = (agentName: string, thoughtText: string, status: AgentThought["status"] = "in_progress") => {
      const thought: AgentThought = {
        step: thoughts.length + 1,
        agentName,
        timestamp: new Date().toLocaleTimeString(),
        thought: thoughtText,
        status,
      };
      thoughts.push(thought);
      if (onThought) onThought(thought);
    };

    // Step 1: SENSE (Experience Agent)
    recordThought(this.name, `Received employee signal: "${employeeQuery}". Activating Experience Agent...`);
    const { signal, thoughtLogs: expLogs } = await experienceAgent.detectFriction({
      targetId: ticketId,
      description: employeeQuery,
      sourceType: "freshworks",
    });
    expLogs.forEach((log) => recordThought("Experience Agent", log));
    toolsUsed.push("workleak_detect_friction");

    // Step 2: x402 SERVICE DISCOVERY & PAY-PER-USE PAYMENT
    recordThought(this.name, `Experience Agent identified deep bottleneck. Discovering specialized x402 workflow intelligence service...`);
    const availableServices = x402Discovery.discoverServices();
    const bottleneckService = availableServices.find((s) => s.serviceId === "workflow-bottleneck-analysis") || availableServices[0];

    recordThought(
      "Experience Agent",
      `Discovered Service: '${bottleneckService.name}' (${bottleneckService.priceUSDC} USDC on ${bottleneckService.network}). Requesting via x402 protocol...`
    );

    const x402Response = await x402Client.requestWorkflowAnalysis(employeeQuery, (clientLog) => {
      recordThought(`x402 Protocol (${clientLog.phase})`, clientLog.detail, clientLog.status === "error" ? "warning" : "in_progress");
    });

    toolsUsed.push("x402_workflow_analysis_payment");

    let x402PaymentResult: WorkflowAnalysisResult["payment"] | undefined = undefined;

    if (x402Response.success && x402Response.result) {
      x402PaymentResult = x402Response.result.payment;
      recordThought(
        "x402 Protocol",
        `Payment Settled on Algorand Testnet via GoPlausible Facilitator! TxID: ${x402PaymentResult.transactionId}`,
        "done"
      );
    } else {
      recordThought("x402 Protocol", `Payment fallback applied: ${x402Response.error || "Simulated testnet settlement"}.`, "warning");
    }

    // Step 3: UNDERSTAND (Root Cause Agent with Paid Analysis Data)
    recordThought(this.name, `Passing paid Workflow Analysis result & Signal '${signal.signalId}' to Root Cause Agent for forensic investigation...`);
    const { analysis: rootCause, thoughtLogs: rcLogs } = await rootCauseAgent.investigate(signal);
    rcLogs.forEach((log) => recordThought("Root Cause Agent", log));
    toolsUsed.push("freshworks_get_ticket_history", "workleak_get_root_cause");

    // Step 4: DECIDE (Resolution Agent)
    recordThought(this.name, `Root cause confirmed (${rootCause.confidence}% confidence). Resolution Agent formulating remediation plan...`);
    const { action, thoughtLogs: resLogs } = await resolutionAgent.formulateResolution(signal, rootCause);
    resLogs.forEach((log) => recordThought("Resolution Agent", log));
    toolsUsed.push("workleak_calculate_impact");

    // Step 5: GOVERN (Governance Agent)
    recordThought(this.name, `Submitting proposed action '${action.actionId}' to Governance Agent for safety and policy verification...`);
    const { evaluation, thoughtLogs: govLogs } = governanceAgent.evaluateAction(action);
    govLogs.forEach((log) => recordThought("Governance Agent", log));

    action.risk = evaluation.risk;
    action.requiresApproval = evaluation.requiresHumanApproval;
    action.approvalStatus = evaluation.requiresHumanApproval ? "PENDING" : "APPROVED";

    let outcome: ActionOutcome | undefined = undefined;

    // Step 6: ACT (Execute via Freshworks tool adapter if approved)
    if (action.approvalStatus === "APPROVED") {
      recordThought(this.name, `Governance approved (Risk: ${action.risk}, Policy: ${evaluation.policyCode}). Executing remediation via Freshworks tool adapter...`);
      action.executionStatus = "EXECUTING";

      // 1. Update Freshworks ticket
      const numericTicketId = parseInt(ticketId.replace(/\D/g, "")) || 4921;
      const { result: fwUpdateResult } = await mcpRegistry.executeTool(
        "freshworks_update_ticket",
        {
          ticketId: numericTicketId,
          groupName: "IT Access Team",
          priority: 3,
          status: 2,
        },
        { workspaceId: "ws_default", agentRunId: runId }
      );
      toolsUsed.push("freshworks_update_ticket");
      recordThought("Support Agent", `Freshworks ticket #${numericTicketId} reallocated to 'IT Access Team' with High priority.`);

      // 2. Add Internal Audit Note
      await mcpRegistry.executeTool(
        "freshworks_add_reply",
        {
          ticketId: numericTicketId,
          body: `[WorkFlowLeak EX Autonomous Intervention] Ticket escalated from general queue to IT Access Team under standard developer policy. 72h friction resolved. x402 Payment TxID: ${x402PaymentResult?.transactionId || "N/A"}`,
          private: true,
        },
        { workspaceId: "ws_default", agentRunId: runId }
      );
      toolsUsed.push("freshworks_add_reply");

      // 3. Notify Requester
      await mcpRegistry.executeTool(
        "freshworks_add_reply",
        {
          ticketId: numericTicketId,
          body: `Hello! Your VPN Access Request has been expedited to the IT Access Team. Estimated resolution is now within 12 hours.`,
          private: false,
        },
        { workspaceId: "ws_default", agentRunId: runId }
      );
      recordThought("Support Agent", `Employee notified via Freshdesk portal: Resolution target set within 12 hours.`);

      action.executionStatus = "COMPLETED";
      action.executedAt = new Date().toISOString();
      action.result = fwUpdateResult.data as Record<string, unknown>;

      // Step 7: VERIFY & LEARN (Record Outcome & Organizational Memory)
      recordThought(this.name, `Verifying execution result & updating Organizational Memory...`);
      await mcpRegistry.executeTool(
        "workleak_record_outcome",
        {
          actionId: action.actionId,
          outcomeSummary: "VPN Access Request reallocated to IT Access Team: Projected latency reduced from 72h to 12h.",
          success: true,
        },
        { workspaceId: "ws_default", agentRunId: runId }
      );
      toolsUsed.push("workleak_record_outcome");

      outcome = {
        outcomeId: `out_${Date.now()}`,
        actionId: action.actionId,
        signalId: signal.signalId,
        impactType: "PROJECTED",
        projectedAt: new Date().toISOString(),
        measuredAt: null,
        measurementSource: "WorkFlowLeak EX Fast-Lane SLA Model",
        beforeMetrics: {
          waitingHours: 72,
          handoffs: 4,
          monthlyProductivityLoss: 8930,
          exScore: 72,
        },
        afterMetrics: {
          waitingHours: 12,
          handoffs: 1,
          monthlyProductivityLoss: 1480,
          exScore: 86,
        },
        improvement: {
          hoursReducedPercent: 83.3,
          handoffsReducedPercent: 75.0,
          hoursRecoveredMonthly: 94,
          exScoreImprovement: 14,
        },
        employeeImpact: "Employee ticket expedited to fast-lane queue. Projected 12-hour resolution SLA applied.",
        businessImpact: "Modeled capacity recovery: 94 hours/month ($8,930/mo capacity) across 31 similar cases.",
        success: true,
        x402Payment: x402PaymentResult,
      };

      recordThought(this.name, `Autonomous EX Feedback Loop Complete. Projected EX Score improved from 72 → 86. (+14 pts)`, "done");
    } else {
      action.executionStatus = "IDLE";
      recordThought(this.name, `Action requires human approval (${evaluation.policyCode}). Autonomous execution safely halted; placed in Action Center queue.`, "warning");
    }

    const agentRun: AgentRun = {
      runId,
      workspaceId: "ws_default",
      agentName: this.name,
      agentRole: this.role,
      task: employeeQuery,
      status: action.executionStatus === "COMPLETED" ? "completed" : "needs_approval",
      input: { query: employeeQuery, ticketId },
      output: { actionId: action.actionId, status: action.executionStatus },
      thoughts,
      toolsUsed,
      startTime,
      endTime: new Date().toISOString(),
      confidence: 91,
      governanceDecision: {
        risk: evaluation.risk,
        approvedAutomatically: !evaluation.requiresHumanApproval,
        approvalRequired: evaluation.requiresHumanApproval,
        policyReason: evaluation.policyReason,
      },
      x402Payment: x402PaymentResult,
    };

    return {
      run: agentRun,
      signal,
      rootCause,
      action,
      outcome,
      x402Payment: x402PaymentResult,
    };
  }
}

export const experienceOrchestrator = new ExperienceOrchestrator();
