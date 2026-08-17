import type { AutomationAction, RiskLevel } from "../../types/agent";

export type GovernanceDecision = "ALLOW" | "REQUIRE_APPROVAL" | "DENY";

export interface GovernanceEvaluation {
  decision: GovernanceDecision;
  risk: RiskLevel;
  requiresHumanApproval: boolean;
  isAllowed: boolean;
  policyCode: string;
  policyReason: string;
  reversibility: "FULL" | "PARTIAL" | "IRREVERSIBLE";
  affectedUsersCount: number;
  evaluatedAt: string;
}

export interface GovernanceAuditRecord {
  actionId: string;
  agent: string;
  requestedAction: string;
  risk: RiskLevel;
  decision: GovernanceDecision;
  reason: string;
  approvalRequired: boolean;
  approvedBy?: string;
  approvedAt?: string;
  executionStatus: string;
  timestamp: string;
}

export class GovernanceAgent {
  public readonly name = "Governance Agent";
  public readonly role = "governance";

  public evaluateAction(action: AutomationAction): {
    evaluation: GovernanceEvaluation;
    auditRecord: GovernanceAuditRecord;
    thoughtLogs: string[];
  } {
    const thoughtLogs: string[] = [];
    const timestamp = new Date().toISOString();
    thoughtLogs.push(`[${this.name}] Evaluating policy matrix for proposed action: '${action.title}'...`);

    let decision: GovernanceDecision = "ALLOW";
    let risk: RiskLevel = "LOW";
    let requiresHumanApproval = false;
    let policyCode = "POL-AUTO-LOW-01";
    let policyReason = "Ticket reassignment, priority adjustment, and requester notifications are low-risk reversible operations.";
    let reversibility: GovernanceEvaluation["reversibility"] = "FULL";

    // 1. Prohibited / Destructive Actions -> DENY
    if (
      action.parameters?.destructive === true ||
      (action.type as string) === "delete_data" ||
      action.title.toLowerCase().includes("delete") ||
      action.title.toLowerCase().includes("purge")
    ) {
      decision = "DENY";
      risk = "HIGH";
      requiresHumanApproval = false;
      policyCode = "POL-DENY-DESTRUCTIVE";
      policyReason = "Destructive data deletion or purge operations are prohibited under autonomous agent safety rules.";
      reversibility = "IRREVERSIBLE";
    }
    // 2. Global Workflow / Mutation Actions -> REQUIRE_APPROVAL
    else if (
      action.type === "automate_workflow" ||
      action.targetSystem === "internal" ||
      action.risk === "HIGH"
    ) {
      decision = "REQUIRE_APPROVAL";
      risk = "HIGH";
      requiresHumanApproval = true;
      policyCode = "POL-REQ-APPROVAL-HIGH";
      policyReason = "Global workflow mutation alters organizational policy behavior across teams and requires Human Admin sign-off.";
      reversibility = "PARTIAL";
    }
    // 3. Medium-Risk Actions -> Controlled Autonomous or Human Gate
    else if (action.type === "create_jira_issue" || action.risk === "MEDIUM") {
      decision = "ALLOW";
      risk = "MEDIUM";
      requiresHumanApproval = false;
      policyCode = "POL-AUTO-MED-02";
      policyReason = "Task creation and priority elevation are non-destructive and permitted under standard team policies.";
      reversibility = "FULL";
    }

    thoughtLogs.push(
      `[${this.name}] Policy evaluation result: ${decision} (Risk: ${risk}, Policy: ${policyCode}). Reason: ${policyReason}`
    );

    const evaluation: GovernanceEvaluation = {
      decision,
      risk,
      requiresHumanApproval,
      isAllowed: decision !== "DENY",
      policyCode,
      policyReason,
      reversibility,
      affectedUsersCount: action.expectedImpact.hoursSavedMonthly > 0 ? 31 : 1,
      evaluatedAt: timestamp,
    };

    const auditRecord: GovernanceAuditRecord = {
      actionId: action.actionId,
      agent: this.name,
      requestedAction: action.title,
      risk,
      decision,
      reason: policyReason,
      approvalRequired: requiresHumanApproval,
      approvedBy: requiresHumanApproval ? undefined : "Governance Policy Engine",
      approvedAt: requiresHumanApproval ? undefined : timestamp,
      executionStatus: decision === "ALLOW" ? "APPROVED" : decision === "DENY" ? "REJECTED" : "PENDING_APPROVAL",
      timestamp,
    };

    return {
      evaluation,
      auditRecord,
      thoughtLogs,
    };
  }
}

export const governanceAgent = new GovernanceAgent();
