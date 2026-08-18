import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { mcpRegistry } from "../../lib/mcp/registry";
import {
  Activity,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { ToolCallBadge } from "../agents/ToolCallBadge";

export function AgentActivityView() {
  const toolLogs = mcpRegistry.getExecutionLog();

  const structuredActivity = [
    { time: "13:02:11", agent: "Experience Agent", event: "Detected 72h friction & 4 handoffs on VPN request", type: "agent", status: "success" },
    { time: "13:02:12", agent: "Support Agent", event: "Retrieved Freshworks ticket #4921 metadata & activity timeline", type: "mcp", tool: "freshworks_get_ticket", status: "success" },
    { time: "13:02:14", agent: "Root Cause Agent", event: "Identified manual approval routing bottleneck (91% confidence)", type: "agent", status: "success" },
    { time: "13:02:16", agent: "Resolution Agent", event: "Generated auto-routing action to IT Access Team queue", type: "agent", status: "success" },
    { time: "13:02:17", agent: "Governance Agent", event: "Evaluated policy POL-AUTO-LOW-01: Low risk, autonomous execution permitted", type: "governance", status: "success" },
    { time: "13:02:18", agent: "Freshworks Sandbox", event: "Executed freshworks_update_ticket(#4921) -> Group: IT Access Team (Sandbox)", type: "mcp", tool: "freshworks_update_ticket", status: "success" },
    { time: "13:02:19", agent: "WorkFlowLeak Engine", event: "Recorded outcome in Organizational Memory: Projected EX Score 72 -> 86 (+14 pts)", type: "learn", status: "success" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Agent Activity & Audit Trail</h2>
            <Badge variant="outline" className="text-xs">
              Agent Execution & Audit Log
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Transparent, timestamped execution log of agent reasoning, governance evaluations, and tool adapter invocations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-600 text-white font-semibold">
            System Healthy
          </Badge>
        </div>
      </div>

      {/* Structured Chronological Activity Timeline */}
      <Card className="bg-card shadow-sm">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-base flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <span>Demo Golden Path Timeline</span>
          </CardTitle>
          <CardDescription>Chronological audit trail of multi-agent demo journey (Synthetic Scenario)</CardDescription>
        </CardHeader>
        <CardContent className="p-5 space-y-3">
          {structuredActivity.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border bg-muted/20 p-3 hover:bg-muted/40 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded shrink-0">
                  {item.time}
                </span>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-primary">{item.agent}</span>
                    {item.type === "governance" && (
                      <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-500/30">
                        Governance Sign-Off
                      </Badge>
                    )}
                    {item.type === "learn" && (
                      <Badge variant="outline" className="text-[10px] text-purple-600 border-purple-500/30">
                        Organizational Memory
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-foreground">{item.event}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                {item.tool && (
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {item.tool}
                  </Badge>
                )}
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Tool Execution Registry Logs */}
      <Card className="bg-card shadow-sm">
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Wrench className="h-4 w-4 text-primary" />
                <span>Tool Dispatch History (MCP-Ready Architecture)</span>
              </CardTitle>
              <CardDescription>Adapter invocations to Freshworks Sandbox, Jira, and WorkFlowLeak tools</CardDescription>
            </div>
            <Badge variant="outline">{toolLogs.length} Executions</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-5 space-y-3">
          {toolLogs.length > 0 ? (
            toolLogs.map((call) => (
              <div key={call.toolCallId} className="space-y-2 rounded-lg border bg-muted/20 p-3.5">
                <div className="flex items-center justify-between">
                  <ToolCallBadge toolCall={call} />
                  <span className="text-[11px] text-muted-foreground">{new Date(call.timestamp).toLocaleTimeString()}</span>
                </div>
                {call.result?.systemMessage && (
                  <p className="text-xs text-muted-foreground pl-1">{call.result.systemMessage}</p>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-muted-foreground">
              No runtime tool calls recorded in this session yet. Launch the Assistant to trigger real-time tool execution.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
