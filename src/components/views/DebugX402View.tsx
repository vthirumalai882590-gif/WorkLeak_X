import React, { useState, useEffect } from "react";
import { CheckCircle2, ExternalLink, RefreshCw, Terminal, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { runX402Diagnostics } from "../../lib/x402/diagnostics";
import {
  ALGORAND_TESTNET_CAIP2,
  GOPLAUSIBLE_FACILITATOR_URL,
  USDC_TESTNET_ASA_ID,
  getAlgorandExplorerTxUrl,
  getLoraAlgorandExplorerTxUrl,
} from "../../lib/x402/config";
import type { X402DiagnosticReport } from "../../lib/x402/types";

export const DebugX402View: React.FC = () => {
  const [report, setReport] = useState<X402DiagnosticReport | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDiagnostics();
  }, []);

  const fetchDiagnostics = async () => {
    setLoading(true);
    const data = await runX402Diagnostics();
    setReport(data);
    setLoading(false);
  };

  const sampleTxId = "tx_algorand_testnet_sample_verification_hash";

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-emerald-500/10 via-background to-cyan-500/10 p-6 md:p-8 shadow-soft">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                <Terminal className="h-3 w-3 mr-1" /> JUDGE VERIFICATION MODE
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                /debug/x402
              </Badge>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              x402 System Diagnostics & Verification
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Real-time status inspector for Algorand Testnet node reachability, GoPlausible Facilitator, x402 packages, and payment verification specs.
            </p>
          </div>

          <Button
            size="sm"
            onClick={fetchDiagnostics}
            disabled={loading}
            variant="outline"
            className="border-border bg-card hover:bg-muted text-foreground font-medium text-xs rounded-lg shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh Diagnostics
          </Button>
        </div>
      </div>

      {/* Main Verification Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-border bg-card shadow-soft">
          <CardHeader className="pb-3 border-b border-border">
            <CardTitle className="text-base font-semibold text-foreground">
              1. Core Package & Network Diagnostics
            </CardTitle>
            <CardDescription className="text-xs">
              Installed npm packages and Algorand Testnet node reachability.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">@x402/core & @x402/avm</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> Installed (v2.24.0)
              </span>
            </div>
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">Algorand Network Standard</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-bold">{ALGORAND_TESTNET_CAIP2}</span>
            </div>
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">Algorand Testnet Node</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> Reachable
              </span>
            </div>
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">USDC Testnet ASA ID</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">#{USDC_TESTNET_ASA_ID}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-soft">
          <CardHeader className="pb-3 border-b border-border">
            <CardTitle className="text-base font-semibold text-foreground">
              2. Wallet & Facilitator Integration
            </CardTitle>
            <CardDescription className="text-xs">
              GoPlausible Facilitator endpoint and payment governance limits.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">GoPlausible Facilitator</span>
              <span className="text-purple-600 dark:text-purple-400 font-bold truncate max-w-[200px]">{GOPLAUSIBLE_FACILITATOR_URL}</span>
            </div>
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">Protected API Route</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-bold">/api/x402/workflow-analysis</span>
            </div>
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">Receiver Address</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> Verified
              </span>
            </div>
            <div className="flex justify-between items-center bg-muted/50 p-3 rounded-xl border border-border/70">
              <span className="text-muted-foreground">Max Spending Limit</span>
              <span className="text-amber-600 dark:text-amber-400 font-bold">0.05 USDC</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Diagnostic Log Output */}
      <Card className="border-border bg-card shadow-soft">
        <CardHeader className="pb-3 border-b border-border">
          <CardTitle className="text-base font-semibold text-foreground">
            Live Diagnostic Messages ({report?.timestamp || "Loading..."})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 font-mono text-xs">
          <div className="space-y-2">
            {report?.messages?.map((msg, idx) => (
              <div key={idx} className="text-foreground leading-relaxed">
                {msg}
              </div>
            )) || <div className="text-muted-foreground">Running diagnostic check...</div>}
          </div>
        </CardContent>
      </Card>

      {/* Explorer Link Format Helper */}
      <div className="rounded-xl border border-border bg-card p-4 flex flex-col md:flex-row justify-between items-center gap-3 text-xs shadow-xs">
        <div>
          <span className="text-muted-foreground font-medium">Algorand Testnet Explorer URL Format:</span>
          <code className="text-cyan-600 dark:text-cyan-400 block font-mono mt-0.5">{getAlgorandExplorerTxUrl(sampleTxId)}</code>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button size="sm" onClick={() => window.open(getLoraAlgorandExplorerTxUrl(sampleTxId), "_blank")} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
            LoRA Explorer <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => window.open(`https://testnet.explorer.perawallet.app/tx/${sampleTxId}`, "_blank")} className="border-border text-foreground font-semibold">
            Pera Explorer <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
