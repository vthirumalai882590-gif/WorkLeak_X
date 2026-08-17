import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import {
  Bot,
  Send,
  Loader2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { experienceOrchestrator } from "../../lib/agents/orchestrator";
import type { OrchestrationResult } from "../../lib/agents/orchestrator";
import type { AgentThought } from "../../types/agent";
import { ToolCallBadge } from "../agents/ToolCallBadge";

interface AssistantViewProps {
  onResolutionComplete?: (result: OrchestrationResult) => void;
}

export function AssistantView({ onResolutionComplete }: AssistantViewProps) {
  const [inputQuery, setInputQuery] = useState("My VPN request has been pending for three days.");
  const [isRunning, setIsRunning] = useState(false);
  const [thoughts, setThoughts] = useState<AgentThought[]>([]);
  const [result, setResult] = useState<OrchestrationResult | null>(null);

  const samplePrompts = [
    "My VPN request has been pending for three days.",
    "Why is PR #142 waiting on review for 48 hours?",
    "Our team has 3 duplicate status meetings every week.",
    "Hardware onboarding request #8102 is stuck in approvals.",
  ];

  const handleRun = async (queryText: string) => {
    if (!queryText.trim() || isRunning) return;
    setIsRunning(true);
    setThoughts([]);
    setResult(null);

    try {
      const res = await experienceOrchestrator.runJourney(
        queryText,
        "REQ-4921",
        (thought) => {
          setThoughts((prev) => [...prev, thought]);
        }
      );
      setResult(res);
      if (onResolutionComplete) {
        onResolutionComplete(res);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="rounded-xl border border-primary/20 bg-card p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Autonomous Employee Assistant</h3>
            <p className="text-xs text-muted-foreground">
              Report workplace friction or investigate stalled requests across Freshworks, Jira, and GitHub
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Freshworks Sandbox Adapter (MCP-Ready)
          </Badge>
        </div>
      </div>

      {/* Main interaction grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Chat input & Prompt presets */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="bg-card shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Inquire or Report Friction</CardTitle>
              <CardDescription>Enter natural language query or choose a scenario</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRun(inputQuery);
                }}
                className="space-y-3"
              >
                <div className="relative">
                  <Input
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder="Describe friction, e.g. My VPN request is stuck..."
                    disabled={isRunning}
                    className="pr-10"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isRunning || !inputQuery.trim()}
                    className="absolute right-1 top-1 h-8 w-8 bg-primary text-primary-foreground"
                  >
                    {isRunning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  </Button>
                </div>

                <Button
                  type="button"
                  onClick={() => handleRun(inputQuery)}
                  disabled={isRunning || !inputQuery.trim()}
                  className="w-full bg-primary text-primary-foreground font-semibold"
                >
                  {isRunning ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Agents Investigating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Trigger Multi-Agent Investigation
                    </>
                  )}
                </Button>
              </form>

              <div className="space-y-2 pt-2 border-t">
                <span className="text-xs font-semibold text-muted-foreground uppercase">Sample Demo Scenarios</span>
                <div className="space-y-1.5">
                  {samplePrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={isRunning}
                      onClick={() => {
                        setInputQuery(prompt);
                        handleRun(prompt);
                      }}
                      className="w-full text-left rounded-lg border bg-muted/20 px-3 py-2 text-xs hover:bg-muted/40 transition-colors flex items-center justify-between text-muted-foreground hover:text-foreground"
                    >
                      <span className="truncate">{prompt}</span>
                      <ArrowRight className="h-3 w-3 shrink-0 ml-1 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Context Card */}
          <Card className="bg-card/80 shadow-sm border-dashed">
            <CardContent className="p-4 text-xs text-muted-foreground space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Governed Multi-Agent Pipeline</span>
              </div>
              <p>
                Every employee inquiry triggers: <strong>Experience Agent</strong> (Friction sense) → <strong>Root Cause Agent</strong> (Forensics) → <strong>Resolution Agent</strong> (Action formulation) → <strong>Governance Agent</strong> (Policy check) → <strong>MCP Execution</strong>.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Live Agent Reasoning & Resolution Card */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="bg-card shadow-sm min-h-[420px]">
            <CardHeader className="pb-3 border-b flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Bot className="h-4 w-4 text-primary" />
                  <span>Agent Investigation Timeline</span>
                </CardTitle>
                <CardDescription>Live multi-agent coordination telemetry</CardDescription>
              </div>
              {isRunning && (
                <Badge className="bg-amber-500/15 text-amber-600 dark:text-amber-400 animate-pulse border-amber-500/30">
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Reasoning in Progress
                </Badge>
              )}
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {thoughts.length === 0 && !isRunning && (
                <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/60">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">Ready for Investigation</h4>
                    <p className="text-xs max-w-sm mt-1">
                      Enter an employee friction inquiry on the left to watch agents sense, understand, decide, and act.
                    </p>
                  </div>
                </div>
              )}

              {/* Live thoughts stream */}
              {thoughts.length > 0 && (
                <div className="space-y-3.5">
                  {thoughts.map((thought, idx) => (
                    <div key={idx} className="rounded-lg border bg-muted/20 p-3.5 space-y-1.5 animate-in fade-in slide-in-from-bottom-2 duration-200">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-primary">{thought.agentName}</span>
                          <span className="text-[10px] text-muted-foreground tabular">{thought.timestamp}</span>
                        </div>
                        {thought.status === "done" && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                        {thought.status === "warning" && <AlertCircle className="h-3.5 w-3.5 text-amber-500" />}
                      </div>
                      <p className="text-xs text-foreground leading-relaxed">{thought.thought}</p>
                      {thought.toolCall && <ToolCallBadge toolCall={thought.toolCall} />}
                    </div>
                  ))}
                </div>
              )}

              {/* Final Resolution Card when completed */}
              {result && (
                <div className="rounded-xl border-2 border-emerald-500/30 bg-emerald-500/5 p-5 space-y-4 animate-in zoom-in-95 duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      <h4 className="font-bold text-sm text-foreground">Action Executed · Projected 12h Resolution SLA</h4>
                    </div>
                    <Badge className="bg-emerald-600 text-white">COMPLETED (SANDBOX)</Badge>
                  </div>

                  <div className="rounded-lg border bg-card p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-primary">Freshworks Ticket #4921</span>
                      <span className="text-emerald-600 font-bold">Escalated to IT Access Team</span>
                    </div>
                    <p className="text-muted-foreground">
                      Alex Rivera's VPN request has been fast-tracked. Reassignment and elevated SLA rules applied via Freshworks tool adapter.
                    </p>
                  </div>

                  {result.outcome && (
                    <div className="grid grid-cols-3 gap-2.5 text-xs text-center">
                      <div className="rounded-lg border bg-card p-2.5">
                        <div className="text-muted-foreground text-[10px] uppercase">Projected Latency</div>
                        <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">72h → 12h SLA</div>
                      </div>
                      <div className="rounded-lg border bg-card p-2.5">
                        <div className="text-muted-foreground text-[10px] uppercase">Handoffs</div>
                        <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">4 hops → 1</div>
                      </div>
                      <div className="rounded-lg border bg-card p-2.5">
                        <div className="text-muted-foreground text-[10px] uppercase">Projected EX Score</div>
                        <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">72 → 86 (+14)</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
