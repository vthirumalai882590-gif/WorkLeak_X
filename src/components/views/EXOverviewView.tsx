import { useState } from "react";
import type { ExperienceSignal } from "../../types/agent";
import type { EXScoreBreakdown } from "../../lib/exScore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  TrendingUp,
  AlertTriangle,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Bot,
  Zap,
  Layers,
} from "lucide-react";

interface EXOverviewViewProps {
  exScore: EXScoreBreakdown;
  signals: ExperienceSignal[];
  onOpenAssistant: () => void;
  onOpenFriction: () => void;
  onOpenActions?: () => void;
}

export function EXOverviewView({
  exScore,
  signals,
  onOpenAssistant,
  onOpenFriction,
}: EXOverviewViewProps) {
  const [selectedDimension, setSelectedDimension] = useState<keyof EXScoreBreakdown["dimensions"]>("resolutionSpeed");

  const criticalSignals = signals.filter((s) => s.severity === "Critical").length;
  const totalEmployees = signals.reduce((acc, s) => acc + s.affectedEmployees, 0) || 142;
  const totalRecoverableHours = 312; // aggregate projection

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-background to-secondary/10 p-6 md:p-8 shadow-soft">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary text-primary-foreground">Autonomous EX Platform</Badge>
              <Badge variant="outline" className="border-amber-500/40 text-amber-600 dark:text-amber-400">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Freshworks Sandbox Adapter
              </Badge>
              <Badge variant="outline" className="text-sky-600 dark:text-sky-400 border-sky-500/30">
                MCP-Ready Architecture
              </Badge>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Employee Experience Command Center
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              WorkFlowLeak EX continuously senses friction across workplace tools, investigates root causes with specialized AI agents, and coordinates governed resolutions through Freshworks and enterprise tool adapters.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Button size="lg" className="bg-primary text-primary-foreground shadow-md hover:bg-primary/90" onClick={onOpenAssistant}>
              <Bot className="h-4 w-4 mr-2" />
              Launch Assistant
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenFriction}>
              <AlertTriangle className="h-4 w-4 mr-2 text-amber-500" />
              View Friction Signals
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* EX Score Card */}
        <Card className="col-span-2 md:col-span-1 lg:col-span-2 border-primary/30 bg-card/90 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <TrendingUp className="h-20 w-20 text-primary" />
          </div>
          <CardHeader className="pb-1">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">Deterministic EX Score</CardDescription>
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-4xl font-extrabold tracking-tight text-foreground">{exScore.overallScore}</span>
              <span className="text-sm font-semibold text-muted-foreground">/ 100</span>
              <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                Grade {exScore.grade}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+14 pts Projected gain after fast-lane interventions</span>
            </div>
          </CardContent>
        </Card>

        {/* Active Friction */}
        <Card className="bg-card/90 shadow-sm">
          <CardHeader className="pb-1">
            <CardDescription className="text-xs font-semibold uppercase">Active Friction</CardDescription>
            <CardTitle className="text-2xl font-bold">{signals.length || 8}</CardTitle>
          </CardHeader>
          <CardContent className="pt-1 text-xs text-muted-foreground flex items-center gap-1">
            <span className="text-amber-500 font-semibold">{criticalSignals || 2} critical</span>
            <span>signals</span>
          </CardContent>
        </Card>

        {/* Affected Employees */}
        <Card className="bg-card/90 shadow-sm">
          <CardHeader className="pb-1">
            <CardDescription className="text-xs font-semibold uppercase">Affected Users</CardDescription>
            <CardTitle className="text-2xl font-bold flex items-center gap-1.5">
              <Users className="h-5 w-5 text-sky-500" />
              <span>{totalEmployees}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-1 text-xs text-muted-foreground">
            Across 4 departments
          </CardContent>
        </Card>

        {/* Recoverable Hours */}
        <Card className="bg-card/90 shadow-sm">
          <CardHeader className="pb-1">
            <CardDescription className="text-xs font-semibold uppercase">Recoverable Hours</CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <Clock className="h-5 w-5" />
              <span>{totalRecoverableHours}h</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-1 text-xs text-muted-foreground">
            ≈ $29,640/mo capacity
          </CardContent>
        </Card>

        {/* Agent Resolution Rate */}
        <Card className="bg-card/90 shadow-sm">
          <CardHeader className="pb-1">
            <CardDescription className="text-xs font-semibold uppercase">Agent Resolution</CardDescription>
            <CardTitle className="text-2xl font-bold text-primary flex items-center gap-1">
              <Zap className="h-5 w-5 text-amber-500" />
              <span>92.4%</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-1 text-xs text-muted-foreground">
            Avg response: 1.8s
          </CardContent>
        </Card>
      </div>

      {/* EX Score Dimension Breakdown */}
      <Card className="bg-card/90 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">EX Health Score Dimensions</CardTitle>
              <CardDescription>Transparent weighted breakdown of employee workplace friction</CardDescription>
            </div>
            <Badge variant="outline" className="text-xs">
              Sense → Understand → Act Model
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {Object.entries(exScore.dimensions).map(([key, dim]) => (
              <button
                key={key}
                onClick={() => setSelectedDimension(key as keyof EXScoreBreakdown["dimensions"])}
                className={`rounded-xl border p-4 text-left transition-all ${
                  selectedDimension === key
                    ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/30"
                    : "border-border bg-muted/20 hover:bg-muted/40"
                }`}
              >
                <div className="text-xs text-muted-foreground font-medium">{dim.label}</div>
                <div className="text-2xl font-bold mt-1 text-foreground">{dim.score} <span className="text-xs text-muted-foreground font-normal">/ 100</span></div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${dim.score >= 85 ? "bg-emerald-500" : dim.score >= 70 ? "bg-amber-500" : "bg-rose-500"}`}
                    style={{ width: `${dim.score}%` }}
                  />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl border bg-muted/30 p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-primary uppercase">
                {exScore.dimensions[selectedDimension].label} Focus
              </span>
              <p className="text-sm text-foreground">
                {exScore.dimensions[selectedDimension].detail}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={onOpenFriction}>
              Investigate <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Two Column Section: Top Friction Areas & Top Root Causes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Friction Areas */}
        <Card className="bg-card/90 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Top Friction Areas by Department</CardTitle>
                <CardDescription>Where employees face the greatest operational drag</CardDescription>
              </div>
              <Layers className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { team: "IT Operations", friction: "VPN & Access Request Stalls", loss: "$8,930/mo", hours: "94h", severity: "High" },
              { team: "Engineering Core", friction: "Pull Request Review Bottlenecks", loss: "$11,400/mo", hours: "120h", severity: "Critical" },
              { team: "Product & Design", friction: "Meeting Overload & Zero-Action Syncs", loss: "$4,560/mo", hours: "48h", severity: "Medium" },
              { team: "HR Operations", friction: "Onboarding Hardware Handshake Delays", loss: "$4,750/mo", hours: "50h", severity: "Medium" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border bg-muted/20 p-3 hover:bg-muted/40 transition-colors">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{item.team}</span>
                    <Badge variant={item.severity === "Critical" ? "destructive" : item.severity === "High" ? "secondary" : "outline"} className="text-[10px] h-4.5 px-1.5">
                      {item.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.friction}</p>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-sm text-foreground">{item.hours}</div>
                  <div className="text-xs text-muted-foreground">{item.loss}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Root Causes & Autonomous Interventions */}
        <Card className="bg-card/90 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Top Systemic Root Causes</CardTitle>
                <CardDescription>Proven fixes learned in Organizational Memory</CardDescription>
              </div>
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { cause: "Manual Approval Routing", fix: "Fast-lane direct assignment to IT Access Team", confidence: "91%", impact: "72h → 12h" },
              { cause: "PR Review Handoff Stalemate", fix: "Automated on-call secondary reviewer escalation", confidence: "88%", impact: "48h → 14h" },
              { cause: "Zero-Action Recurring Syncs", fix: "Convert to asynchronous Slack digest recipe", confidence: "94%", impact: "45m/wk saved" },
              { cause: "Ownership Ambiguity on Tickets", fix: "Keyword & skill-matrix auto-tagging rule", confidence: "86%", impact: "4 hops → 1 hop" },
            ].map((item, idx) => (
              <div key={idx} className="rounded-lg border bg-muted/20 p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-primary">{item.cause}</span>
                  <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                    {item.impact}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">Recommended Fix: {item.fix}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
