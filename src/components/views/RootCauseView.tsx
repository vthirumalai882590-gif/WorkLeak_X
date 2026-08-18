import type { ExperienceSignal, RootCauseAnalysis } from "../../types/agent";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  CheckCircle2,
  Zap,
} from "lucide-react";

interface RootCauseViewProps {
  activeSignal?: ExperienceSignal;
  rootCause?: RootCauseAnalysis;
  onGenerateResolution?: () => void;
}

export function RootCauseView({
  activeSignal,
  rootCause,
  onGenerateResolution,
}: RootCauseViewProps) {
  const signal = activeSignal || {
    signalId: "sig_REQ-4921",
    workspaceId: "ws_default",
    source: "freshworks" as const,
    sourceEntityId: "REQ-4921",
    type: "access_request_delay",
    category: "Long wait time" as const,
    fingerprint: "Approval Black Hole" as const,
    title: "Delayed VPN Access Provisioning (REQ-4921)",
    team: "IT Operations",
    affectedEmployees: 31,
    waitingHours: 72,
    handoffsCount: 4,
    similarCasesCount: 31,
    severity: "High" as const,
    timestamp: new Date().toISOString(),
    evidence: "72 hours elapsed since request creation with 4 sequential reassignments across general queue.",
    confidence: 91,
    status: "active" as const,
    productivityLossMonthly: 8930,
  };

  const analysis = rootCause || {
    analysisId: "rc_sig_REQ-4921",
    signalId: "sig_REQ-4921",
    rootCause: "Manual approval routing without dynamic policy-based access rules.",
    confidence: 91,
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Root Cause Intelligence</h2>
            <Badge className="bg-primary text-primary-foreground font-semibold">
              {analysis.confidence}% Confidence
            </Badge>
            <Badge variant="outline" className="border-amber-500/30 text-amber-600 dark:text-amber-400 text-[10px] font-semibold">
              SYNTHETIC DEMO SCENARIO
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Forensic analysis of workplace bottlenecks, handoff friction, and systemic root causes
          </p>
        </div>
        {onGenerateResolution && (
          <Button className="bg-primary text-primary-foreground" onClick={onGenerateResolution}>
            <Zap className="h-4 w-4 mr-2" />
            Formulate Governed Action Plan
          </Button>
        )}
      </div>

      {/* Main Focus: Problem vs Root Cause Card */}
      <Card className="border-primary/30 bg-card shadow-sm">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Active Investigation</Badge>
            <Badge variant="outline">{signal.sourceEntityId}</Badge>
            <Badge variant="outline">{signal.fingerprint}</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Observed Symptom</span>
              <h3 className="text-lg font-bold text-foreground">{signal.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{signal.evidence}</p>
              <div className="flex items-center gap-4 text-xs font-medium text-foreground pt-1">
                <span>Latency: <strong className="text-rose-500">{signal.waitingHours}h</strong></span>
                <span>Handoffs: <strong className="text-amber-500">{signal.handoffsCount} hops</strong></span>
                <span>Similar: <strong className="text-sky-500">{signal.similarCasesCount} cases</strong></span>
              </div>
            </div>

            <div className="space-y-2 md:border-l md:pl-6">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Identified Root Cause</span>
              <h3 className="text-lg font-bold text-primary">{analysis.rootCause}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {analysis.recommendedFix}
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                <span>Fixable via Freshworks Agent Studio autonomous routing</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forensic Evidence Graph */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analysis.evidence.map((item, idx) => (
          <Card key={idx} className="bg-card shadow-sm">
            <CardHeader className="pb-2">
              <CardDescription className="text-xs font-semibold uppercase">{item.factor}</CardDescription>
              <CardTitle className="text-base text-foreground font-bold">{item.metric}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-xs text-muted-foreground">
              <div>Threshold: <span className="font-semibold text-foreground">{item.threshold}</span></div>
              <p className="pt-1 text-[11px] leading-relaxed">{item.impact}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Before vs After Workflow Replay */}
      <Card className="bg-card shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Workflow Replay: Before vs. After Resolution</CardTitle>
          <CardDescription>Visualizing the eliminated routing friction</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-rose-600 dark:text-rose-400">
              <span>BEFORE: Manual Multi-Hop Routing</span>
              <span>72 Hours Elapsed · 4 Handoffs</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono leading-relaxed">
              {analysis.beforeWorkflowDescription}
            </p>
          </div>

          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>AFTER: WorkFlowLeak EX Autonomous Fast-Lane</span>
              <span>12 Hours SLA · 1 Handoff</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono leading-relaxed">
              {analysis.afterWorkflowDescription}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
