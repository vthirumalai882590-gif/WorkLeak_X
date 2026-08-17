import type { AutomationAction } from "../../types/agent";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ShieldAlert, CheckCircle2, XCircle, ArrowRight, Clock } from "lucide-react";

interface ApprovalDialogProps {
  action: AutomationAction;
  onApprove: (actionId: string) => void;
  onReject: (actionId: string) => void;
  onClose: () => void;
}

export function ApprovalDialog({ action, onApprove, onReject, onClose }: ApprovalDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-xl border bg-card p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Human-in-the-Loop Action Approval</h3>
              <p className="text-xs text-muted-foreground">Governance Agent flagged this action for policy sign-off</p>
            </div>
          </div>
          <Badge variant={action.risk === "HIGH" ? "destructive" : "secondary"}>
            {action.risk} RISK
          </Badge>
        </div>

        <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
          <div>
            <span className="text-xs font-semibold uppercase text-muted-foreground">Proposed Action</span>
            <p className="font-semibold text-sm mt-0.5">{action.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t text-xs">
            <div>
              <span className="text-muted-foreground">Target System:</span>
              <span className="ml-1 font-semibold uppercase">{action.targetSystem}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Target Entity:</span>
              <span className="ml-1 font-mono font-medium">{action.targetEntityId}</span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary">
            <Clock className="h-4 w-4" />
            <span>Expected Impact & Capacity Gain</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded bg-card/80 p-2 border">
              <div className="text-muted-foreground text-[11px]">Resolution Time</div>
              <div className="font-semibold flex items-center gap-1 mt-0.5">
                <span className="line-through text-muted-foreground">{action.expectedImpact.resolutionTimeBefore}</span>
                <ArrowRight className="h-3 w-3 text-emerald-500" />
                <span className="text-emerald-500 font-bold">{action.expectedImpact.resolutionTimeAfter}</span>
              </div>
            </div>
            <div className="rounded bg-card/80 p-2 border">
              <div className="text-muted-foreground text-[11px]">Handoffs</div>
              <div className="font-semibold flex items-center gap-1 mt-0.5">
                <span>{action.expectedImpact.handoffsBefore}</span>
                <ArrowRight className="h-3 w-3 text-emerald-500" />
                <span className="text-emerald-500 font-bold">{action.expectedImpact.handoffsAfter}</span>
              </div>
            </div>
            <div className="rounded bg-card/80 p-2 border">
              <div className="text-muted-foreground text-[11px]">EX Score Jump</div>
              <div className="font-bold text-emerald-500 mt-0.5">+{action.expectedImpact.exScoreImpact} pts</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="outline" size="sm" className="text-rose-500 hover:bg-rose-500/10" onClick={() => onReject(action.actionId)}>
            <XCircle className="h-4 w-4 mr-1.5" />
            Reject Action
          </Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => onApprove(action.actionId)}>
            <CheckCircle2 className="h-4 w-4 mr-1.5" />
            Approve & Execute
          </Button>
        </div>
      </div>
    </div>
  );
}
