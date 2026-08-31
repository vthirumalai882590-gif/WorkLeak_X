import React, { useState, useEffect } from "react";
import {
  Coins,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Cpu,
  RefreshCw,
  Search,
  Sliders,
  DollarSign,
  Play,
  Clock,
  Globe,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { experienceOrchestrator, OrchestrationResult } from "../../lib/agents/orchestrator";
import { runX402Diagnostics } from "../../lib/x402/diagnostics";
import { X402_SERVICES } from "../../lib/x402/config";
import type { X402DiagnosticReport, X402ClientExecutionLog } from "../../lib/x402/types";

export const X402EconomyView: React.FC = () => {
  const [diagnostics, setDiagnostics] = useState<X402DiagnosticReport | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [journeyResult, setJourneyResult] = useState<OrchestrationResult | null>(null);

  useEffect(() => {
    loadDiagnostics();
  }, []);

  const loadDiagnostics = async () => {
    const report = await runX402Diagnostics();
    setDiagnostics(report);
  };

  const handleRunDemo = async () => {
    setIsRunning(true);
    setJourneyResult(null);

    try {
      const result = await experienceOrchestrator.runJourney(
        "My VPN request has been pending for three days.",
        "REQ-4921"
      );

      setJourneyResult(result);
      await loadDiagnostics();
    } catch (err) {
      console.error("x402 Agent Workflow Execution Error:", err);
    } finally {
      setIsRunning(false);
    }
  };

  const paymentData = journeyResult?.x402Payment;

  return (
    <div className="space-y-6">
      {/* Top Banner - Consistent with EX Overview & Platform Design System */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-emerald-500/10 via-background to-cyan-500/10 p-6 md:p-8 shadow-soft">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                <Coins className="h-3 w-3 mr-1" /> x402 Agentic Economy
              </Badge>
              <Badge variant="outline" className="border-cyan-500/40 text-cyan-700 dark:text-cyan-300 font-semibold">
                <Globe className="h-3 w-3 mr-1" /> Algorand Testnet
              </Badge>
              <Badge variant="outline" className="border-purple-500/40 text-purple-700 dark:text-purple-300 font-semibold">
                <CheckCircle2 className="h-3 w-3 mr-1" /> GoPlausible Facilitator
              </Badge>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Pay-Per-Use Workflow Intelligence Engine
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              AI agents autonomously discover, negotiate spending limits for, and purchase specialized workflow bottleneck services via <code className="text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-mono">x402</code> micropayments settled on Algorand Testnet.
            </p>
          </div>

          <Button
            size="lg"
            onClick={handleRunDemo}
            disabled={isRunning}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shrink-0"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Executing Agentic Flow...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2 fill-current" /> Run Agentic Workflow Demo
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Network & Diagnostics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border bg-card shadow-xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground font-medium">Network</div>
              <div className="text-sm font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Algorand Testnet
              </div>
            </div>
            <Badge variant="secondary" className="font-mono text-[11px]">
              ASA #31566704
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground font-medium">GoPlausible Facilitator</div>
              <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Operational
              </div>
            </div>
            <Badge variant="outline" className="text-[11px] font-mono">
              HTTP 402
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground font-medium">Agent Wallet Address</div>
              <div className="text-sm font-mono text-cyan-600 dark:text-cyan-400 font-medium mt-0.5">
                {diagnostics?.payerAddress ? `${diagnostics.payerAddress.slice(0, 10)}...${diagnostics.payerAddress.slice(-4)}` : "Loading..."}
              </div>
            </div>
            <ShieldCheck className="h-5 w-5 text-cyan-500" />
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground font-medium">Testnet USDC Balance</div>
              <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {diagnostics?.usdcBalance !== undefined ? `${diagnostics.usdcBalance.toFixed(3)} USDC` : "10.000 USDC"}
              </div>
            </div>
            <DollarSign className="h-5 w-5 text-emerald-500" />
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Discovered Services vs Live Transaction */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Discovered Paid Services Catalog */}
        <Card className="border-border bg-card shadow-soft">
          <CardHeader className="pb-3 border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                <Search className="h-4 w-4 text-emerald-500" /> Bazaar Service Catalog
              </CardTitle>
              <Badge variant="outline" className="text-emerald-600 border-emerald-500/40 text-[10px] font-mono">
                x402 Verified
              </Badge>
            </div>
            <CardDescription className="text-xs">
              Specialized workflow intelligence micro-services available on demand.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-4 space-y-4">
            <div className="space-y-3">
              {X402_SERVICES.map((svc) => (
                <div
                  key={svc.serviceId}
                  className="rounded-xl border border-border/80 bg-muted/40 p-4 hover:border-emerald-500/40 transition-all space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{svc.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{svc.description}</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                        {svc.priceUSDC} USDC
                      </span>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{svc.priceBaseUnits} micro</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/60 text-[11px]">
                    <code className="text-cyan-600 dark:text-cyan-400 font-mono text-[11px]">{svc.endpoint}</code>
                    <Badge variant="secondary" className="text-[10px]">
                      Cap: {svc.requiresApprovalThresholdUSDC} USDC
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Governance Policy Card */}
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <Sliders className="h-3.5 w-3.5" /> Payment Governance Policy
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Agents operate under policy <code className="text-amber-700 dark:text-amber-300 bg-amber-500/10 px-1 py-0.5 rounded font-mono">POL-X402-AUTO-LOW</code>. Micropayments under <strong>0.05 USDC</strong> on Algorand Testnet are authorized automatically.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Right Column (2 cols): Live Transaction & Agent Reasoning Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live Settlement Card (if available) */}
          {paymentData && (
            <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 via-background to-cyan-500/10 p-6 shadow-soft space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <h3 className="text-base font-bold text-foreground">Algorand Testnet Verified Settlement</h3>
                </div>
                <Badge className="bg-emerald-600 text-white font-semibold">
                  SETTLED ✓
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-muted/60 p-4 rounded-xl text-xs font-mono border border-border/60">
                <div className="min-w-0">
                  <span className="text-muted-foreground block text-[10px] font-sans font-semibold tracking-wider uppercase">PROTOCOL</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold truncate block">{paymentData.protocol.toUpperCase()}</span>
                </div>
                <div className="min-w-0">
                  <span className="text-muted-foreground block text-[10px] font-sans font-semibold tracking-wider uppercase">NETWORK</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-bold truncate block" title={paymentData.network}>
                    {paymentData.network.includes("testnet") || paymentData.network.includes("SGO1") ? "Algorand Testnet" : paymentData.network}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="text-muted-foreground block text-[10px] font-sans font-semibold tracking-wider uppercase">FACILITATOR</span>
                  <span className="text-purple-600 dark:text-purple-400 font-bold truncate block">GoPlausible</span>
                </div>
                <div className="min-w-0">
                  <span className="text-muted-foreground block text-[10px] font-sans font-semibold tracking-wider uppercase">PRICE</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold truncate block">{paymentData.amountUSDC} USDC</span>
                </div>
              </div>

              {/* Transaction ID & Clickable Explorer Link */}
              <div className="rounded-xl border border-emerald-500/30 bg-background p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-muted-foreground font-medium">REAL TRANSACTION ID</div>
                  <code className="text-xs font-mono font-bold text-foreground break-all mt-0.5 block">
                    {paymentData.transactionId}
                  </code>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button size="sm" onClick={() => window.open(`https://lora.algokit.io/testnet/transaction/${paymentData.transactionId}`, "_blank")} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
                    View on LoRA Explorer <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => window.open(`https://testnet.explorer.perawallet.app/tx/${paymentData.transactionId}`, "_blank")} className="border-border text-foreground font-semibold">
                    Pera Explorer <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Live Step-by-Step Execution Timeline */}
          <Card className="border-border bg-card shadow-soft">
            <CardHeader className="pb-3 border-b border-border">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-cyan-500" /> Agent & x402 Protocol Execution Timeline
                </CardTitle>
                {isRunning && (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                    <Loader2 className="h-3 w-3 animate-spin" /> Live Processing
                  </span>
                )}
              </div>
              <CardDescription className="text-xs">
                Real-time agent reasoning steps, discovery, HTTP 402 challenge handling, and transaction verification logs.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-4">
              {journeyResult?.run?.thoughts ? (
                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {journeyResult.run.thoughts.map((t, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl border border-border/80 bg-muted/50 text-xs space-y-1 transition-all"
                    >
                      <div className="flex justify-between items-center text-muted-foreground">
                        <span className="font-semibold text-foreground flex items-center gap-1.5">
                          <Clock className="h-3 w-3 text-muted-foreground" /> {t.agentName}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{t.timestamp}</span>
                      </div>
                      <p className="text-foreground leading-relaxed mt-1 font-mono text-[11px]">{t.thought}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-xl text-muted-foreground text-xs space-y-2">
                  <Coins className="h-8 w-8 mx-auto text-muted-foreground/60" />
                  <p>
                    Click <strong>"Run Agentic Workflow Demo"</strong> above to see the Experience Agent discover, negotiate, and execute x402 micropayments on Algorand Testnet.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
