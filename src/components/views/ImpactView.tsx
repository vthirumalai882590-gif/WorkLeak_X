import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import {
  ArrowRight,
} from "lucide-react";
import { formatCurrency } from "../../lib/utils";

export function ImpactView() {
  const comparisonData = [
    {
      metric: "Resolution Latency",
      baseline: "72 Hours",
      executionStatus: "Updated in Freshworks",
      projected: "12 Hours SLA",
      change: "-83.3% (Projected)",
      detail: "Direct fast-lane queue routing rule applied",
      positive: true,
    },
    {
      metric: "Handoff Touchpoints",
      baseline: "4 Handoffs",
      executionStatus: "Reassigned to Tier-2",
      projected: "1 Handoff",
      change: "-75.0% (Projected)",
      detail: "Direct assignment to IT Access Team",
      positive: true,
    },
    {
      metric: "EX Health Score",
      baseline: "72 / 100",
      executionStatus: "Formula Recalculated",
      projected: "86 / 100",
      change: "+14 pts (Projected)",
      detail: "Deterministic EX model shift: Grade C+ → A",
      positive: true,
    },
    {
      metric: "Monthly Recoverable Capacity",
      baseline: "0h (Drag)",
      executionStatus: "Rule Stored in Memory",
      projected: "94 Hours / mo",
      change: "+94 hrs / mo",
      detail: "Capacity gain modeled across 31 similar cases",
      positive: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Impact Modeling & Projection</h2>
            <Badge variant="outline" className="text-sky-600 dark:text-sky-400 border-sky-500/30 font-semibold">
              Projected vs. Baseline Impact Model
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Transparent before vs. after comparison of employee experience and operational velocity
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs text-muted-foreground">
            Assumes $95/hr developer cost
          </Badge>
        </div>
      </div>

      {/* Impact Distinction Callout Banner */}
      <div className="rounded-xl border bg-card/60 p-4 text-xs text-muted-foreground grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-1">
          <span className="font-bold text-foreground flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            1. Baseline (Historical)
          </span>
          <p>Measured from imported historical tickets, PRs, and calendar logs before agent intervention.</p>
        </div>
        <div className="space-y-1">
          <span className="font-bold text-foreground flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            2. Execution Result
          </span>
          <p>Immediate outcome returned by tool execution (e.g. Freshworks ticket group updated, requester notified).</p>
        </div>
        <div className="space-y-1">
          <span className="font-bold text-foreground flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            3. Projected Impact
          </span>
          <p>Expected capacity and SLA improvement based on fast-lane policy rules before full post-intervention telemetry accumulates.</p>
        </div>
      </div>

      {/* Primary Benchmark Card */}
      <Card className="border-primary/30 bg-gradient-to-r from-primary/10 via-card to-secondary/10 shadow-sm overflow-hidden">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b pb-6">
            <div>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                End-to-End Resolution Benchmark (Demo Golden Path)
              </span>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                Demo Case · VPN Access Provisioning (#4921)
              </h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-2xl">
                WorkFlowLeak EX detected 72h stall, isolated manual routing root cause, executed a simulated Freshworks sandbox action, and applied the fast-lane routing rule.
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-muted-foreground uppercase font-medium">Projected Monthly Capacity Gain</span>
              <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {formatCurrency(8930)}
              </div>
              <span className="text-xs text-muted-foreground">94 engineering hours/mo modeled</span>
            </div>
          </div>

          {/* 4 Core Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {comparisonData.map((item, idx) => (
              <div key={idx} className="rounded-xl border bg-card/90 p-4 space-y-2 shadow-sm">
                <span className="text-xs font-semibold text-muted-foreground uppercase">{item.metric}</span>
                <div className="pt-1 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Baseline:</span>
                    <span className="font-semibold text-foreground">{item.baseline}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-primary font-medium">Projected:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{item.projected}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t">
                  <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                    {item.change}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground truncate max-w-[120px]">{item.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Aggregate Org Capacity Gain */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">EX Health Score Trajectory</CardTitle>
            <CardDescription>Mathematical shift in the deterministic 5-dimension model</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border bg-muted/20 p-4">
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">Baseline (Pre-Intervention)</span>
                <div className="text-2xl font-bold text-foreground">72 / 100 <span className="text-xs text-rose-500 font-normal">(Grade C+)</span></div>
                <p className="text-xs text-muted-foreground">Frequent 72h+ stalls & multi-hop handoffs</p>
              </div>
              <ArrowRight className="h-6 w-6 text-primary shrink-0" />
              <div className="space-y-1 text-right">
                <span className="text-xs text-emerald-600 font-semibold">Projected (Post-Intervention)</span>
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">86 / 100 <span className="text-xs font-normal">(Grade A)</span></div>
                <p className="text-xs text-muted-foreground">Governed fast-lane routing active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Organizational Memory & Prevention</CardTitle>
            <CardDescription>How the system prevents future recurrence</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="rounded-lg border bg-muted/20 p-3 space-y-1">
              <div className="flex items-center justify-between font-semibold text-primary">
                <span>Pattern: vpn_manual_approval_routing</span>
                <Badge variant="outline" className="text-[10px]">Learned Strategy</Badge>
              </div>
              <p className="text-muted-foreground">
                Replaces general triage queue with direct IT Access Team routing under Standard Developer Policy.
              </p>
            </div>

            <div className="rounded-lg border bg-muted/20 p-3 space-y-1">
              <div className="flex items-center justify-between font-semibold text-primary">
                <span>Pattern: pr_review_stalemate</span>
                <Badge variant="outline" className="text-[10px]">Learned Strategy</Badge>
              </div>
              <p className="text-muted-foreground">
                Triggers on-call secondary reviewer escalation when idle time exceeds 48 hours.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
