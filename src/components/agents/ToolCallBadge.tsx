import type { MCPToolCall } from "../../types/mcp";
import { Badge } from "../ui/badge";
import { Wrench, CheckCircle2, AlertCircle, Clock } from "lucide-react";

export function ToolCallBadge({ toolCall }: { toolCall: MCPToolCall }) {
  const getIcon = () => {
    switch (toolCall.status) {
      case "success":
        return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />;
      case "error":
        return <AlertCircle className="h-3.5 w-3.5 text-rose-500" />;
      default:
        return <Clock className="h-3.5 w-3.5 text-amber-500 animate-spin" />;
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-md border bg-muted/40 px-2.5 py-1 text-xs font-mono">
      <Wrench className="h-3.5 w-3.5 text-primary" />
      <span className="font-semibold text-foreground">{toolCall.toolName}</span>
      <span className="text-muted-foreground">({toolCall.targetSystem})</span>
      <Badge variant="outline" className="h-5 text-[10px] px-1.5 uppercase font-medium">
        {toolCall.riskLevel}
      </Badge>
      {getIcon()}
      {toolCall.executionDurationMs !== undefined && (
        <span className="text-muted-foreground tabular">{toolCall.executionDurationMs}ms</span>
      )}
    </div>
  );
}
