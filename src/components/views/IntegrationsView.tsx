import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  ExternalLink,
  Layers,
  Bot,
  Copy,
  Info,
} from "lucide-react";

export function IntegrationsView() {
  const [copiedSchema, setCopiedSchema] = useState<string | null>(null);

  const freshworksActions = [
    {
      action: "workleak_detect_friction",
      category: "Friction Sensing",
      description: "Calculates wait-time drag, handoff frequency, and SLA bottlenecks from ticket telemetry.",
      inputSchema: `{ "ticketId": "number", "category": "string?" }`,
      outputSchema: `{ "frictionDetected": "boolean", "waitingHours": "number", "handoffs": "number", "severity": "string" }`,
      status: "PROTOTYPE / SANDBOX",
    },
    {
      action: "workleak_get_root_cause",
      category: "Forensic Intelligence",
      description: "Traverses reassignment activities to isolate systemic queue routing bottlenecks.",
      inputSchema: `{ "ticketId": "number", "evidence": "string" }`,
      outputSchema: `{ "rootCause": "string", "confidence": "number", "contributingFactors": "string[]" }`,
      status: "PROTOTYPE / SANDBOX",
    },
    {
      action: "workleak_execute_resolution",
      category: "Autonomous Action",
      description: "Executes governed group reassignments, priority updates, and automated requester notifications.",
      inputSchema: `{ "ticketId": "number", "targetGroup": "string", "priority": "number", "notifyRequester": "boolean" }`,
      outputSchema: `{ "success": "boolean", "updatedTicketId": "number", "slaTargetHours": "number" }`,
      status: "PROTOTYPE / SANDBOX",
    },
    {
      action: "workleak_measure_impact",
      category: "Outcome Verification",
      description: "Compares pre-action baseline with post-action SLA and records learned patterns into Organizational Memory.",
      inputSchema: `{ "actionId": "string", "ticketId": "number" }`,
      outputSchema: `{ "latencyDropPercent": "number", "capacityRecoveredHours": "number", "exScoreDelta": "number" }`,
      status: "PROTOTYPE / SANDBOX",
    },
  ];

  const enterpriseIntegrations = [
    {
      name: "Freshservice / Freshdesk",
      type: "ITSM & Support",
      status: "PROTOTYPE / SANDBOX",
      statusDetail: "MCP-Ready Adapter (Sandbox Execution)",
      authType: "API Key + Domain Webhook",
      icon: "🟠",
    },
    {
      name: "Jira Software",
      type: "Issue & Sprint Tracking",
      status: "LOCAL ADAPTER",
      statusDetail: "In-memory MCP tool adapter (Mock backend)",
      authType: "OAuth 2.0 / REST API v3",
      icon: "🔵",
    },
    {
      name: "GitHub",
      type: "Code Reviews & PR Telemetry",
      status: "LOCAL ADAPTER",
      statusDetail: "In-memory MCP tool adapter (Mock backend)",
      authType: "GitHub App / Webhooks",
      icon: "⚫",
    },
    {
      name: "Slack",
      type: "Async Workflows & Bot Notifications",
      status: "LOCAL ADAPTER",
      statusDetail: "In-memory MCP tool adapter (Mock backend)",
      authType: "Bot Token / Incoming Webhooks",
      icon: "🟣",
    },
    {
      name: "Google Calendar",
      type: "Meeting Overload Analytics",
      status: "LOCAL ADAPTER",
      statusDetail: "In-memory MCP tool adapter (Mock backend)",
      authType: "Google Workspace Service Account",
      icon: "🟢",
    },
    {
      name: "Standalone MCP JSON-RPC Server",
      type: "Distributed MCP Transport",
      status: "ROADMAP",
      statusDetail: "Planned external daemon transport over stdio/SSE",
      authType: "mTLS / Session Token",
      icon: "⚡",
    },
  ];

  const handleCopySchema = (actionName: string, schemaJson: string) => {
    navigator.clipboard.writeText(schemaJson);
    setCopiedSchema(actionName);
    setTimeout(() => setCopiedSchema(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Integrations & Architecture</h2>
            <Badge className="bg-primary text-primary-foreground font-semibold">
              Track 1 Ready
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Architectural connectors and action schemas bridging WorkFlowLeak EX with Freshworks Agent Studio and enterprise tools
          </p>
        </div>

        {/* Capability Status Legend */}
        <div className="flex flex-wrap items-center gap-2 text-[10px]">
          <span className="text-muted-foreground font-semibold uppercase">Legend:</span>
          <Badge variant="outline" className="text-emerald-600 dark:text-emerald-400 border-emerald-500/30">REAL</Badge>
          <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">SANDBOX</Badge>
          <Badge variant="outline" className="text-sky-600 dark:text-sky-400 border-sky-500/30">LOCAL ADAPTER</Badge>
          <Badge variant="outline" className="text-muted-foreground">ROADMAP</Badge>
        </div>
      </div>

      {/* Primary Freshworks Agent Studio Architecture Banner */}
      <Card className="border-primary/30 bg-gradient-to-r from-primary/10 via-card to-secondary/10 shadow-sm">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-primary-foreground">Freshworks Agent Studio</Badge>
                <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                  ● Prototype / Sandbox Adapter
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-foreground mt-1">
                WorkFlowLeak EX Action Provider for Freshworks
              </h3>
              <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
                WorkFlowLeak EX defines standard action contracts compatible with Freshworks Agent Studio. In this prototype environment, requests run through our typed sandbox adapter. Live Freshworks API credentials are kept securely in server-side secrets (<code className="font-mono text-[11px] bg-muted px-1 rounded">FRESHWORKS_API_KEY</code>) and are never exposed to the client-side bundle.
              </p>
            </div>
            <Button variant="outline" size="sm" className="shrink-0" onClick={() => window.open("https://developers.freshworks.com/", "_blank")}>
              Freshworks Docs <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Freshworks Exposed Actions Table */}
      <Card className="bg-card shadow-sm">
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" />
                <span>Freshworks Agent Studio Action Schemas</span>
              </CardTitle>
              <CardDescription>Typed action contracts registered for Freshworks Agent Studio workflows</CardDescription>
            </div>
            <Badge variant="outline" className="text-xs">
              OpenAPI / JSON Schema
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-5 space-y-3">
          {freshworksActions.map((act, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3.5 hover:bg-muted/40 transition-colors">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-primary">{act.action}</span>
                  <Badge variant="outline" className="text-[10px]">
                    {act.category}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{act.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] font-mono pt-1">
                  <div className="rounded bg-muted/60 p-1.5 text-muted-foreground">
                    <span className="font-bold text-foreground">Input:</span> {act.inputSchema}
                  </div>
                  <div className="rounded bg-muted/60 p-1.5 text-muted-foreground">
                    <span className="font-bold text-foreground">Output:</span> {act.outputSchema}
                  </div>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 self-start sm:self-center">
                <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30 text-[10px]">
                  {act.status}
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs px-2"
                  onClick={() => handleCopySchema(act.action, JSON.stringify({ action: act.action, input: act.inputSchema, output: act.outputSchema }, null, 2))}
                >
                  <Copy className="h-3 w-3 mr-1" />
                  {copiedSchema === act.action ? "Copied" : "Copy Schema"}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Enterprise Connectors List */}
      <Card className="bg-card shadow-sm">
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                <span>Enterprise Tool Adapters (MCP-Ready Architecture)</span>
              </CardTitle>
              <CardDescription>Tool abstractions adhering to Model Context Protocol interface contracts</CardDescription>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Info className="h-3.5 w-3.5" />
              <span>Typed local execution layer</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-5 space-y-3">
          {enterpriseIntegrations.map((conn, idx) => (
            <div key={idx} className="flex items-center justify-between rounded-lg border bg-muted/20 p-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-xl">{conn.icon}</span>
                <div>
                  <div className="font-bold text-foreground">{conn.name}</div>
                  <span className="text-muted-foreground">{conn.type} · {conn.statusDetail}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className={`text-[10px] ${
                    conn.status === "PROTOTYPE / SANDBOX"
                      ? "text-amber-600 dark:text-amber-400 border-amber-500/30"
                      : conn.status === "LOCAL ADAPTER"
                      ? "text-sky-600 dark:text-sky-400 border-sky-500/30"
                      : "text-muted-foreground"
                  }`}
                >
                  {conn.status}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
