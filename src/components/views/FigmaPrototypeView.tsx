import { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Bot,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export function FigmaPrototypeView() {
  const [currentScreen, setCurrentScreen] = useState<number>(1);

  const screens = [
    { id: 1, name: "1. Landing / Introduction", subtitle: "Product Vision & Loop", status: "VISION / CONCEPT" },
    { id: 2, name: "2. EX Command Center", subtitle: "Executive Health Overview", status: "IMPLEMENTED ENGINE" },
    { id: 3, name: "3. Employee Assistant", subtitle: "Friction Reporting Intake", status: "WORKING DEMO" },
    { id: 4, name: "4. Friction Detection", subtitle: "Sensed Bottleneck Alert", status: "IMPLEMENTED HEURISTICS" },
    { id: 5, name: "5. Agent Investigation", subtitle: "Coordinated Agent Telemetry", status: "IMPLEMENTED MULTI-AGENT" },
    { id: 6, name: "6. Root Cause Analysis", subtitle: "Forensic Breakdown", status: "IMPLEMENTED ROOT CAUSE AGENT" },
    { id: 7, name: "7. Resolution Plan", subtitle: "Before vs After Fast-Lane", status: "IMPLEMENTED RESOLUTION AGENT" },
    { id: 8, name: "8. Freshworks Sandbox Exec", subtitle: "Tool Adapter Execution", status: "SANDBOX ADAPTER" },
    { id: 9, name: "9. Employee Resolution", subtitle: "Requester SLA Confirmation", status: "WORKING DEMO" },
    { id: 10, name: "10. Impact Measurement", subtitle: "Projected ROI & EX Gain", status: "PROJECTED IMPACT MODEL" },
    { id: 11, name: "11. Agent Activity Log", subtitle: "Audit Stream", status: "IMPLEMENTED AUDIT LOG" },
    { id: 12, name: "12. Action Center / Gov", subtitle: "Human-in-the-Loop Queue", status: "IMPLEMENTED GOVERNANCE QUEUE" },
  ];

  const handleNext = () => {
    if (currentScreen < 12) setCurrentScreen(currentScreen + 1);
  };

  const handlePrev = () => {
    if (currentScreen > 1) setCurrentScreen(currentScreen - 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Interactive Clickable Figma Prototype</h2>
            <Badge className="bg-primary text-primary-foreground font-semibold">
              Stage 1 Deliverable
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Complete 12-screen end-to-end product journey representing the full WorkFlowLeak EX architecture
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={handlePrev} disabled={currentScreen === 1}>
            <ChevronLeft className="h-4 w-4 mr-1" /> Previous
          </Button>
          <span className="text-xs font-mono font-semibold px-2">
            {currentScreen} / 12
          </span>
          <Button size="sm" className="bg-primary text-primary-foreground" onClick={handleNext} disabled={currentScreen === 12}>
            Next <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>

      {/* Screen step carousel selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b">
        {screens.map((s) => (
          <button
            key={s.id}
            onClick={() => setCurrentScreen(s.id)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-left flex items-center gap-1.5 border ${
              currentScreen === s.id
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-muted/30 text-muted-foreground border-border hover:bg-muted/60"
            }`}
          >
            <span className="font-bold">{s.id}.</span>
            <span className="truncate max-w-[120px]">{s.name.split(". ")[1]}</span>
          </button>
        ))}
      </div>

      {/* Prototype Frame Container */}
      <div className="mx-auto max-w-5xl rounded-2xl border-2 border-border bg-card shadow-2xl overflow-hidden min-h-[580px] flex flex-col justify-between">
        {/* Prototype Screen Header */}
        <div className="bg-muted/40 px-6 py-3 border-b flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="font-mono text-[11px] ml-2 text-foreground font-semibold">
              WorkFlowLeak EX · Prototype View · {screens[currentScreen - 1].name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] font-bold text-primary border-primary/30">
              {screens[currentScreen - 1].status}
            </Badge>
            <Badge variant="outline" className="text-[10px] font-mono hidden sm:inline-flex">
              {screens[currentScreen - 1].subtitle}
            </Badge>
          </div>
        </div>

        {/* Dynamic Screen Content */}
        <div className="p-6 md:p-10 flex-1 flex flex-col justify-center">
          {/* SCREEN 1: LANDING */}
          {currentScreen === 1 && (
            <div className="space-y-6 text-center max-w-3xl mx-auto py-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>The Great Agent Hackathon · Track 1</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
                WorkFlowLeak EX
              </h1>
              <p className="text-lg font-medium text-primary">
                Autonomous Employee Experience Intelligence & Action Platform
              </p>
              <div className="grid grid-cols-5 gap-2 max-w-xl mx-auto pt-4 text-xs font-bold text-muted-foreground">
                <div className="rounded-lg border bg-muted/40 p-2.5">SENSE</div>
                <div className="rounded-lg border bg-muted/40 p-2.5">UNDERSTAND</div>
                <div className="rounded-lg border bg-muted/40 p-2.5">DECIDE</div>
                <div className="rounded-lg border bg-muted/40 p-2.5">ACT</div>
                <div className="rounded-lg border bg-muted/40 p-2.5">LEARN</div>
              </div>
              <div className="pt-6">
                <Button size="lg" className="bg-primary text-primary-foreground font-bold px-8 shadow-lg" onClick={() => setCurrentScreen(2)}>
                  Explore WorkFlowLeak EX <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 2: EX COMMAND CENTER */}
          {currentScreen === 2 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Employee Experience Command Center</h3>
                  <p className="text-xs text-muted-foreground">Live organizational friction and capacity recovery</p>
                </div>
                <Badge className="bg-emerald-600 text-white">Score: 86 / 100</Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="rounded-lg border p-3 bg-muted/20">
                  <div className="text-muted-foreground">Active Friction</div>
                  <div className="text-xl font-bold text-foreground mt-0.5">8 Signals</div>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <div className="text-muted-foreground">Critical Signals</div>
                  <div className="text-xl font-bold text-rose-500 mt-0.5">2 Critical</div>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <div className="text-muted-foreground">Affected Users</div>
                  <div className="text-xl font-bold text-foreground mt-0.5">142 Employees</div>
                </div>
                <div className="rounded-lg border p-3 bg-muted/20">
                  <div className="text-muted-foreground">Recoverable Capacity</div>
                  <div className="text-xl font-bold text-emerald-600 mt-0.5">312h / mo</div>
                </div>
              </div>

              <div className="rounded-lg border bg-muted/10 p-4 flex items-center justify-between">
                <div className="text-xs">
                  <span className="font-bold text-primary">High Friction Alert Detected:</span>
                  <span className="ml-1 text-muted-foreground">VPN Access Request delayed 72h across 4 handoffs.</span>
                </div>
                <Button size="sm" className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(3)}>
                  Investigate in Assistant <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 3: EMPLOYEE ASSISTANT */}
          {currentScreen === 3 && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="rounded-xl border bg-card p-5 space-y-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">U</div>
                  <div className="rounded-lg bg-muted/40 p-3 text-xs text-foreground flex-1">
                    "My VPN request has been pending for three days."
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs"><Bot className="h-4 w-4" /></div>
                  <div className="rounded-lg bg-primary/10 border border-primary/20 p-3.5 text-xs text-foreground flex-1 space-y-2">
                    <p className="font-semibold text-primary">I'll investigate this for you right away.</p>
                    <ul className="space-y-1 text-muted-foreground pl-2 text-[11px]">
                      <li>✓ Checking Freshworks ticket history (#4921)...</li>
                      <li>✓ Checking queue reassignments & ownership...</li>
                      <li>✓ Analyzing workflow pattern against 31 similar cases...</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(4)}>
                  View Friction Detection <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 4: FRICTION DETECTION */}
          {currentScreen === 4 && (
            <div className="space-y-5 max-w-2xl mx-auto">
              <div className="rounded-xl border-2 border-rose-500/30 bg-rose-500/5 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="destructive" className="font-bold">HIGH FRICTION DETECTED</Badge>
                  <span className="text-xs font-semibold text-rose-500">Confidence: 91%</span>
                </div>

                <h3 className="text-lg font-bold text-foreground">VPN Access Request Provisioning Stall</h3>
                <p className="text-xs text-muted-foreground">Ticket #4921 has been stuck in general queue for 72 hours with 4 sequential reassignments.</p>

                <div className="grid grid-cols-3 gap-3 text-center text-xs pt-2">
                  <div className="rounded-lg border bg-card p-3">
                    <div className="text-muted-foreground">Wait Time</div>
                    <div className="text-lg font-bold text-rose-500 mt-0.5">72 Hours</div>
                  </div>
                  <div className="rounded-lg border bg-card p-3">
                    <div className="text-muted-foreground">Handoffs</div>
                    <div className="text-lg font-bold text-amber-500 mt-0.5">4 Hops</div>
                  </div>
                  <div className="rounded-lg border bg-card p-3">
                    <div className="text-muted-foreground">Similar Cases</div>
                    <div className="text-lg font-bold text-primary mt-0.5">31 Cases</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(5)}>
                  Launch Agent Investigation <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 5: AGENT INVESTIGATION */}
          {currentScreen === 5 && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="text-xs font-semibold uppercase text-primary">Multi-Agent Orchestration Timeline</div>
              <div className="space-y-2 text-xs">
                {[
                  { agent: "Experience Agent", text: "Detected 72h SLA breach and 4 handoffs on VPN request", icon: "SENSE" },
                  { agent: "Support Agent", text: "Fetched Freshworks ticket #4921 and history timeline", icon: "FETCH" },
                  { agent: "Root Cause Agent", text: "Isolated manual approval routing bottleneck (91% confidence)", icon: "DIAGNOSE" },
                  { agent: "Workflow Agent", text: "Verified standard developer access policy eligibility", icon: "VALIDATE" },
                  { agent: "Resolution Agent", text: "Formulated fast-lane direct routing to IT Access Team", icon: "PLAN" },
                  { agent: "Governance Agent", text: "Policy POL-AUTO-LOW-01: Approved for autonomous execution", icon: "GOVERN" },
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded-lg border bg-muted/20 p-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded">{step.icon}</span>
                      <span className="font-bold text-foreground">{step.agent}:</span>
                      <span className="text-muted-foreground">{step.text}</span>
                    </div>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(6)}>
                  View Root Cause Intelligence <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 6: ROOT CAUSE */}
          {currentScreen === 6 && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="rounded-xl border bg-card p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-foreground">Root Cause Analysis</h3>
                  <Badge className="bg-emerald-600 text-white">91% Confidence</Badge>
                </div>

                <div className="rounded-lg border bg-primary/5 p-3.5 text-xs space-y-1">
                  <span className="font-bold text-primary uppercase text-[10px]">Primary Root Cause</span>
                  <p className="font-semibold text-foreground">Manual approval routing without dynamic policy-based access rules.</p>
                </div>

                <div className="text-xs space-y-1.5">
                  <span className="font-semibold text-muted-foreground uppercase text-[10px]">Forensic Evidence</span>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded border bg-muted/30 p-2 font-mono">4 ownership hops</div>
                    <div className="rounded border bg-muted/30 p-2 font-mono">18h manager delay</div>
                    <div className="rounded border bg-muted/30 p-2 font-mono">31 similar cases</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(7)}>
                  View Resolution Plan <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 7: RESOLUTION PLAN */}
          {currentScreen === 7 && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="rounded-xl border bg-card p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-foreground">Autonomous Resolution Plan</h3>
                  <Badge variant="outline">Low Risk · Auto Approved</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 space-y-1">
                    <span className="font-bold text-rose-600 text-[10px] uppercase">BEFORE</span>
                    <p className="text-muted-foreground">Employee → Manager → IT Queue → Manual Reassignment</p>
                    <div className="font-bold text-rose-600">72 Hours · 4 Handoffs</div>
                  </div>
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 space-y-1">
                    <span className="font-bold text-emerald-600 text-[10px] uppercase">AFTER</span>
                    <p className="text-muted-foreground">Employee → Access Agent → Fast-Lane IT Access Team</p>
                    <div className="font-bold text-emerald-600">12 Hours · 1 Handoff</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(8)}>
                  Execute via Freshworks Sandbox Adapter <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 8: FRESHWORKS SANDBOX TOOL EXECUTION */}
          {currentScreen === 8 && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="rounded-xl border bg-card p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-base text-foreground">Freshworks Sandbox Adapter</h3>
                    <p className="text-xs text-muted-foreground">Simulated Tool Execution (MCP-Ready Architecture)</p>
                  </div>
                  <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                    SIMULATED SUCCESS
                  </Badge>
                </div>

                <div className="rounded-lg border bg-muted/40 p-4 font-mono text-xs space-y-2 text-foreground">
                  <div className="flex items-center justify-between text-primary font-bold border-b pb-1.5 font-sans">
                    <span>Operation: <code className="font-mono text-xs">freshworks_update_ticket</code></span>
                    <Badge variant="secondary" className="text-[10px] font-mono">SANDBOX</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-sans text-xs">
                    <div><span className="text-muted-foreground">Target Ticket:</span> <strong className="font-mono">#4921</strong></div>
                    <div><span className="text-muted-foreground">Execution Mode:</span> <strong className="text-amber-600">Simulated Sandbox</strong></div>
                    <div><span className="text-muted-foreground">Target Group:</span> <strong className="text-primary font-semibold">IT Access Team</strong></div>
                    <div><span className="text-muted-foreground">Assigned Priority:</span> <strong className="text-rose-500 font-semibold">High</strong></div>
                    <div><span className="text-muted-foreground">Internal Note Appended:</span> <strong>true</strong></div>
                    <div><span className="text-muted-foreground">Requester Notified:</span> <strong>true</strong></div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(9)}>
                  View Employee Resolution <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 9: EMPLOYEE RESOLUTION */}
          {currentScreen === 9 && (
            <div className="space-y-4 max-w-2xl mx-auto text-center py-4">
              <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Request Resolved & Fast-Tracked</h3>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Your VPN access request has been escalated directly to the IT Access Team under the Standard Developer Access policy.
              </p>
              <div className="inline-block rounded-lg border bg-muted/30 px-4 py-2 font-bold text-sm text-emerald-600">
                Expected Resolution: Within 12 Hours (Projected SLA)
              </div>

              <div className="pt-4">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(10)}>
                  View Projected Impact <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 10: PROJECTED IMPACT */}
          {currentScreen === 10 && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <h3 className="font-bold text-base text-foreground">Projected Impact & EX Improvement</h3>
                  <p className="text-xs text-muted-foreground">Modeled outcome based on fast-lane policy rules</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-sky-600 dark:text-sky-400 border-sky-500/30">PROJECTED</Badge>
                  <Badge className="bg-emerald-600 text-white">EX Score: 72 → 86 (+14)</Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div className="rounded-lg border bg-muted/20 p-3">
                  <div className="text-muted-foreground uppercase text-[10px]">Projected Resolution Time</div>
                  <div className="text-lg font-bold text-emerald-600 mt-0.5">72h → 12h</div>
                  <div className="text-[10px] text-muted-foreground">-83.3% drag</div>
                </div>
                <div className="rounded-lg border bg-muted/20 p-3">
                  <div className="text-muted-foreground uppercase text-[10px]">Projected Handoffs</div>
                  <div className="text-lg font-bold text-emerald-600 mt-0.5">4 hops → 1</div>
                  <div className="text-[10px] text-muted-foreground">-75% hops</div>
                </div>
                <div className="rounded-lg border bg-muted/20 p-3">
                  <div className="text-muted-foreground uppercase text-[10px]">Projected Capacity Recovery</div>
                  <div className="text-lg font-bold text-emerald-600 mt-0.5">94 hrs / mo</div>
                  <div className="text-[10px] text-muted-foreground">$8,930/mo modeled gain</div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(11)}>
                  View Agent Activity Log <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 11: AGENT ACTIVITY */}
          {currentScreen === 11 && (
            <div className="space-y-3 max-w-2xl mx-auto text-xs font-mono">
              <div className="font-bold text-foreground font-sans text-sm">Agent Activity Audit Stream</div>
              <div className="space-y-1.5 rounded-lg border bg-muted/20 p-3.5 text-[11px]">
                <div>13:02:11 · <span className="text-primary font-bold">Experience Agent</span>: Detected friction</div>
                <div>13:02:12 · <span className="text-primary font-bold">Support Agent</span>: Retrieved Freshworks ticket #4921</div>
                <div>13:02:14 · <span className="text-primary font-bold">Root Cause Agent</span>: Found manual approval bottleneck</div>
                <div>13:02:16 · <span className="text-primary font-bold">Resolution Agent</span>: Generated fast-lane action</div>
                <div>13:02:18 · <span className="text-primary font-bold">Freshworks Sandbox</span>: Simulated ticket update & fast-lane routing</div>
                <div>13:02:19 · <span className="text-purple-500 font-bold">WorkFlowLeak Memory</span>: Projected impact pattern recorded</div>
              </div>

              <div className="flex justify-end pt-2">
                <Button className="bg-primary text-primary-foreground" onClick={() => setCurrentScreen(12)}>
                  View Action Center <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* SCREEN 12: ACTION CENTER */}
          {currentScreen === 12 && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-foreground">Action Center & Governed Queue</h3>
                <Badge variant="outline">Human-in-the-Loop</Badge>
              </div>

              <div className="space-y-2 text-xs">
                <div className="rounded-lg border bg-muted/20 p-3 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-foreground">Fast-Lane Route VPN Request</span>
                    <p className="text-muted-foreground text-[11px]">Route #4921 to IT Access Team</p>
                  </div>
                  <Badge className="bg-emerald-600 text-white">COMPLETED</Badge>
                </div>
                <div className="rounded-lg border bg-muted/20 p-3 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-foreground">Escalate PR #142 Reviewer</span>
                    <p className="text-muted-foreground text-[11px]">Reassign to secondary on-call lead</p>
                  </div>
                  <Badge className="bg-amber-500 text-white">PENDING APPROVAL</Badge>
                </div>
              </div>

              <div className="pt-2 text-center">
                <Button variant="outline" size="sm" onClick={() => setCurrentScreen(1)}>
                  Restart Journey from Screen 1
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Prototype Footer Navigation Bar */}
        <div className="bg-muted/40 px-6 py-3 border-t flex items-center justify-between text-xs">
          <Button variant="ghost" size="sm" onClick={handlePrev} disabled={currentScreen === 1}>
            <ChevronLeft className="h-4 w-4 mr-1" /> Previous Screen
          </Button>
          <span className="text-muted-foreground font-mono">
            Clickable Journey · Screen {currentScreen} of 12
          </span>
          <Button variant="ghost" size="sm" onClick={handleNext} disabled={currentScreen === 12}>
            Next Screen <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
