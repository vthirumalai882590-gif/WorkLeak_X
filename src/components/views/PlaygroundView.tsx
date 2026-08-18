import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { mcpRegistry } from "../../lib/mcp/registry";
import type { MCPToolDefinition, ToolExecutionResult } from "../../types/mcp";
import {
  Wrench,
  Play,
  Loader2,
  Code2,
} from "lucide-react";

export function PlaygroundView() {
  const tools = mcpRegistry.listTools();
  const [selectedToolName, setSelectedToolName] = useState<string>(tools[0]?.name || "freshworks_get_ticket");
  const [argsJson, setArgsJson] = useState<string>(
    JSON.stringify({ ticketId: 4921 }, null, 2)
  );
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<ToolExecutionResult | null>(null);

  const currentTool = tools.find((t) => t.name === selectedToolName);

  const handleToolSelect = (tool: MCPToolDefinition) => {
    setSelectedToolName(tool.name);
    // Populate default args
    const defaultArgs: Record<string, unknown> = {};
    Object.entries(tool.parameters).forEach(([key, param]) => {
      if (key === "ticketId") defaultArgs[key] = 4921;
      else if (key === "targetId") defaultArgs[key] = "REQ-4921";
      else if (key === "signalId") defaultArgs[key] = "sig-REQ-4921";
      else if (key === "priority") defaultArgs[key] = 3;
      else if (key === "groupName") defaultArgs[key] = "IT Access Team";
      else if (key === "body") defaultArgs[key] = "WorkFlowLeak EX verified routing.";
      else if (param.default !== undefined) defaultArgs[key] = param.default;
      else defaultArgs[key] = param.type === "number" ? 1 : "sample-value";
    });
    setArgsJson(JSON.stringify(defaultArgs, null, 2));
    setExecutionResult(null);
  };

  const handleExecute = async () => {
    setIsExecuting(true);
    setExecutionResult(null);
    try {
      const parsedArgs = JSON.parse(argsJson);
      const { result } = await mcpRegistry.executeTool(
        selectedToolName,
        parsedArgs,
        { workspaceId: "ws_default", agentRunId: `playground_${Date.now()}` }
      );
      setExecutionResult(result);
    } catch (err) {
      setExecutionResult({
        ok: false,
        error: err instanceof Error ? err.message : "Invalid JSON arguments",
        isSimulated: true,
      });
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Agent & MCP Playground</h2>
            <Badge variant="outline" className="text-xs">
              Interactive Testbed
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Test and execute individual Model Context Protocol tools and agent capabilities
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tool selector */}
        <div className="lg:col-span-4 space-y-3">
          <Card className="bg-card shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-sm flex items-center gap-2">
                <Wrench className="h-4 w-4 text-primary" />
                <span>Registered MCP Tools ({tools.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 space-y-1.5 max-h-[500px] overflow-y-auto">
              {tools.map((tool) => (
                <button
                  key={tool.name}
                  type="button"
                  onClick={() => handleToolSelect(tool)}
                  className={`w-full text-left rounded-lg p-2.5 text-xs transition-all flex flex-col gap-1 border ${
                    selectedToolName === tool.name
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-muted/20 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{tool.displayName}</span>
                    <Badge variant="outline" className="text-[10px] uppercase font-mono">
                      {tool.category}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-muted-foreground line-clamp-1">{tool.description}</span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Execution Editor & Result */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="bg-card shadow-sm">
            <CardHeader className="pb-3 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">{currentTool?.displayName}</CardTitle>
                  <CardDescription className="text-xs">{currentTool?.description}</CardDescription>
                </div>
                <Badge variant={currentTool?.riskLevel === "HIGH" ? "destructive" : "outline"} className="text-xs">
                  {currentTool?.riskLevel} RISK
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase">
                  <span>Input Arguments (JSON)</span>
                  <span className="text-[11px] font-normal">Validated against schema</span>
                </div>
                <textarea
                  value={argsJson}
                  onChange={(e) => setArgsJson(e.target.value)}
                  rows={6}
                  className="w-full rounded-lg border bg-muted/30 p-3 font-mono text-xs text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">Permission: <code className="bg-muted px-1.5 py-0.5 rounded">{currentTool?.requiresPermission}</code></span>
                <Button onClick={handleExecute} disabled={isExecuting} className="bg-primary text-primary-foreground font-semibold">
                  {isExecuting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Executing...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Execute MCP Tool
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Execution Result Box */}
          {executionResult && (
            <Card className="bg-card shadow-sm animate-in fade-in duration-200">
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-primary" />
                  <span>Execution Output</span>
                </CardTitle>
                <Badge className={executionResult.ok ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}>
                  {executionResult.ok ? "SIMULATED SUCCESS" : "EXECUTION FAILED"}
                </Badge>
              </CardHeader>
              <CardContent className="p-4 space-y-2">
                {executionResult.systemMessage && (
                  <p className="text-xs text-foreground font-semibold">{executionResult.systemMessage}</p>
                )}
                <pre className="rounded-lg border bg-muted/40 p-3 font-mono text-xs overflow-x-auto text-foreground">
                  {JSON.stringify(executionResult.data || executionResult.error, null, 2)}
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
