import { useState } from "react";
import type { AutomationAction } from "../../types/agent";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { ApprovalDialog } from "../agents/ApprovalDialog";

interface ActionCenterViewProps {
  actions: AutomationAction[];
  onApproveAction: (actionId: string) => void;
  onRejectAction: (actionId: string) => void;
}

export function ActionCenterView({
  actions,
  onApproveAction,
  onRejectAction,
}: ActionCenterViewProps) {
  const [selectedActionForApproval, setSelectedActionForApproval] = useState<AutomationAction | null>(null);
  const [activeTab, setActiveTab] = useState<"ALL" | "PENDING" | "COMPLETED">("ALL");

  const defaultMockActions: AutomationAction[] = [
    {
      actionId: "act-01",
      signalId: "sig-REQ-4921",
      rootCauseId: "rc-01",
      agentRunId: "run-01",
      title: "Reassign & Escalate VPN Request to IT Access Team",
      description: "Route Freshworks ticket #4921 to IT Access Team fast-lane and notify employee with 12h resolution SLA.",
      type: "route_ticket",
      targetSystem: "freshworks",
      targetEntityId: "REQ-4921",
      parameters: { ticketId: 4921, groupName: "IT Access Team", priority: 3 },
      risk: "LOW",
      requiresApproval: false,
      approvalStatus: "APPROVED",
      executionStatus: "COMPLETED",
      expectedImpact: {
        resolutionTimeBefore: "72 hours",
        resolutionTimeAfter: "12 hours",
        handoffsBefore: 4,
        handoffsAfter: 1,
        hoursSavedMonthly: 94,
        exScoreImpact: 14,
      },
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      executedAt: new Date(Date.now() - 3500000).toISOString(),
    },
    {
      actionId: "act-02",
      signalId: "sig-PR-142",
      rootCauseId: "rc-02",
      agentRunId: "run-02",
      title: "Escalate PR #142 Reviewer to Secondary On-Call Lead",
      description: "Reassign stale pull request review to Secondary On-Call Engineer after primary exceeded 24h SLA.",
      type: "reassign_pr_reviewer",
      targetSystem: "github",
      targetEntityId: "PR-142",
      parameters: { prNumber: 142, repo: "acme/api-core" },
      risk: "MEDIUM",
      requiresApproval: true,
      approvalStatus: "PENDING",
      executionStatus: "IDLE",
      expectedImpact: {
        resolutionTimeBefore: "48 hours",
        resolutionTimeAfter: "14 hours",
        handoffsBefore: 3,
        handoffsAfter: 1,
        hoursSavedMonthly: 120,
        exScoreImpact: 11,
      },
      createdAt: new Date().toISOString(),
    },
    {
      actionId: "act-03",
      signalId: "sig-MEET-88",
      rootCauseId: "rc-03",
      agentRunId: "run-03",
      title: "Convert Weekly Sync to Asynchronous Slack Digest",
      description: "Decommission zero-action 45-minute calendar block in favor of automated async Geekbot digest.",
      type: "automate_workflow",
      targetSystem: "slack",
      targetEntityId: "MEET-88",
      parameters: { calendarEventId: "MEET-88", channel: "#engineering-updates" },
      risk: "HIGH",
      requiresApproval: true,
      approvalStatus: "PENDING",
      executionStatus: "IDLE",
      expectedImpact: {
        resolutionTimeBefore: "45 min/wk",
        resolutionTimeAfter: "0 min (async)",
        handoffsBefore: 2,
        handoffsAfter: 0,
        hoursSavedMonthly: 48,
        exScoreImpact: 8,
      },
      createdAt: new Date().toISOString(),
    },
  ];

  const allActions = actions.length > 0 ? actions : defaultMockActions;

  const filteredActions = allActions.filter((act) => {
    if (activeTab === "PENDING") return act.approvalStatus === "PENDING";
    if (activeTab === "COMPLETED") return act.executionStatus === "COMPLETED";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Action Center & Governance</h2>
            <Badge variant="outline" className="text-xs">
              Human-in-the-Loop Queue
            </Badge>
            <Badge variant="outline" className="border-amber-500/30 text-amber-600 dark:text-amber-400 text-[10px] font-semibold">
              SYNTHETIC DEMO QUEUE
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Governed remediation actions formulated by Resolution Agent with risk evaluation and execution controls
          </p>
        </div>
        <div className="flex items-center gap-1 bg-muted/40 p-1 rounded-lg border">
          {(["ALL", "PENDING", "COMPLETED"] as const).map((tab) => (
            <Button
              key={tab}
              size="sm"
              variant={activeTab === tab ? "default" : "ghost"}
              onClick={() => setActiveTab(tab)}
              className="text-xs h-7 px-3"
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      {/* Action Cards List */}
      <div className="space-y-4">
        {filteredActions.map((action) => (
          <Card key={action.actionId} className="bg-card shadow-sm hover:border-primary/40 transition-all">
            <CardContent className="p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={action.risk === "HIGH" ? "destructive" : action.risk === "MEDIUM" ? "secondary" : "outline"} className="text-xs font-semibold">
                      {action.risk} RISK
                    </Badge>
                    <Badge variant="outline" className="uppercase text-[10px] font-mono">
                      {action.targetSystem}
                    </Badge>
                    {action.executionStatus === "COMPLETED" ? (
                      <Badge className="bg-emerald-600 text-white text-[10px]">EXECUTED</Badge>
                    ) : action.approvalStatus === "PENDING" ? (
                      <Badge className="bg-amber-500 text-white text-[10px]">APPROVAL REQUIRED</Badge>
                    ) : (
                      <Badge variant="secondary" className="text-[10px]">READY</Badge>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-foreground">{action.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{action.description}</p>
                </div>

                <div className="flex sm:flex-col items-end gap-2 shrink-0">
                  {action.approvalStatus === "PENDING" && (
                    <Button size="sm" className="bg-primary text-primary-foreground text-xs" onClick={() => setSelectedActionForApproval(action)}>
                      <ShieldAlert className="h-3.5 w-3.5 mr-1.5 text-amber-300" />
                      Review & Approve
                    </Button>
                  )}
                  {action.executionStatus === "COMPLETED" && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Executed (Sandbox)</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Impact Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border bg-muted/20 p-3 text-xs">
                <div>
                  <span className="text-muted-foreground text-[10px] uppercase">Latency Shift</span>
                  <div className="font-semibold flex items-center gap-1 mt-0.5">
                    <span className="line-through text-muted-foreground">{action.expectedImpact.resolutionTimeBefore}</span>
                    <ArrowRight className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500 font-bold">{action.expectedImpact.resolutionTimeAfter}</span>
                  </div>
                </div>

                <div>
                  <span className="text-muted-foreground text-[10px] uppercase">Handoffs</span>
                  <div className="font-semibold flex items-center gap-1 mt-0.5">
                    <span>{action.expectedImpact.handoffsBefore}</span>
                    <ArrowRight className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500 font-bold">{action.expectedImpact.handoffsAfter}</span>
                  </div>
                </div>

                <div>
                  <span className="text-muted-foreground text-[10px] uppercase">Capacity Recovered</span>
                  <div className="font-bold text-foreground mt-0.5">{action.expectedImpact.hoursSavedMonthly}h / mo</div>
                </div>

                <div>
                  <span className="text-muted-foreground text-[10px] uppercase">EX Score Impact</span>
                  <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">+{action.expectedImpact.exScoreImpact} pts</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Approval Dialog Modal */}
      {selectedActionForApproval && (
        <ApprovalDialog
          action={selectedActionForApproval}
          onApprove={(id) => {
            onApproveAction(id);
            setSelectedActionForApproval(null);
          }}
          onReject={(id) => {
            onRejectAction(id);
            setSelectedActionForApproval(null);
          }}
          onClose={() => setSelectedActionForApproval(null)}
        />
      )}
    </div>
  );
}
