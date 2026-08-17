import type { AgentRun } from "../../types/agent";
import { Badge } from "../ui/badge";
import { Bot, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { ToolCallBadge } from "./ToolCallBadge";

export function AgentRunCard({ run }: { run: AgentRun }) {
  const getStatusBadge = () => {
    switch (run.status) {
      case "completed":
        return <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">COMPLETED</Badge>;
      case "needs_approval":
        return <Badge className="bg-amber-500 text-white hover:bg-amber-500">PENDING APPROVAL</Badge>;
      case "failed":
        return <Badge variant="destructive">FAILED</Badge>;
      default:
        return <Badge variant="secondary" className="animate-pulse">THINKING...</Badge>;
    }
  };

  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-sm">{run.agentName}</h4>
              <span className="text-xs text-muted-foreground">({run.agentRole})</span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 max-w-xl truncate">Task: {run.task}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {getStatusBadge()}
          <span className="text-xs text-muted-foreground">{new Date(run.startTime).toLocaleTimeString()}</span>
        </div>
      </div>

      {run.thoughts.length > 0 && (
        <div className="space-y-2 border-l-2 border-primary/30 pl-4 py-1">
          {run.thoughts.map((thought, idx) => (
            <div key={idx} className="text-xs space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-primary">{thought.agentName}</span>
                <span className="text-[10px] text-muted-foreground">{thought.timestamp}</span>
                {thought.status === "done" && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                {thought.status === "warning" && <AlertCircle className="h-3 w-3 text-amber-500" />}
              </div>
              <p className="text-muted-foreground leading-relaxed">{thought.thought}</p>
              {thought.toolCall && <ToolCallBadge toolCall={thought.toolCall} />}
            </div>
          ))}
        </div>
      )}

      {run.governanceDecision && (
        <div className="flex items-center justify-between rounded-lg bg-muted/40 px-3.5 py-2 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="font-medium">Governance Verdict:</span>
            <span className="text-muted-foreground">{run.governanceDecision.policyReason}</span>
          </div>
          <Badge variant="outline" className="font-semibold">
            {run.governanceDecision.risk} RISK
          </Badge>
        </div>
      )}
    </div>
  );
}
