import { useState } from "react";
import type { ExperienceSignal } from "../../types/agent";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Search,
  Clock,
  Users,
  GitBranch,
  TrendingDown,
  Sparkles,
} from "lucide-react";
import { formatCurrency } from "../../lib/utils";

interface FrictionViewProps {
  signals: ExperienceSignal[];
  onInvestigateSignal: (signal: ExperienceSignal) => void;
}

export function FrictionView({ signals, onInvestigateSignal }: FrictionViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("ALL");

  const filteredSignals = signals.filter((sig) => {
    const matchesQuery =
      sig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sig.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sig.fingerprint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = selectedSeverity === "ALL" || sig.severity === selectedSeverity;
    return matchesQuery && matchesSeverity;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Friction Explorer</h2>
            <Badge variant="outline" className="text-[10px] text-amber-600 dark:text-amber-400 border-amber-500/30 font-semibold">
              SYNTHETIC DEMO DATASET
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Real-time workplace friction signals sensed across tickets, meetings, and pull requests
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="font-semibold">
            {signals.length} Signals Monitored
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search friction by title, department, or fingerprint..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {["ALL", "Critical", "High", "Medium"].map((sev) => (
            <Button
              key={sev}
              size="sm"
              variant={selectedSeverity === sev ? "default" : "outline"}
              onClick={() => setSelectedSeverity(sev)}
              className="text-xs"
            >
              {sev}
            </Button>
          ))}
        </div>
      </div>

      {/* Signals List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredSignals.map((signal) => (
          <Card key={signal.signalId} className="bg-card shadow-sm hover:border-primary/40 transition-all">
            <CardContent className="p-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={signal.severity === "Critical" ? "destructive" : signal.severity === "High" ? "secondary" : "outline"}>
                      {signal.severity}
                    </Badge>
                    <Badge variant="outline" className="font-semibold">
                      {signal.fingerprint}
                    </Badge>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs font-semibold text-primary">{signal.team}</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">Source: {signal.source}</span>
                  </div>

                  <h4 className="text-base font-bold text-foreground">{signal.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-3xl">{signal.evidence}</p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-amber-500" />
                      <strong className="text-foreground">{signal.waitingHours}h</strong> wait time
                    </span>
                    <span className="flex items-center gap-1">
                      <GitBranch className="h-3.5 w-3.5 text-sky-500" />
                      <strong className="text-foreground">{signal.handoffsCount}</strong> handoffs
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-purple-500" />
                      <strong className="text-foreground">{signal.affectedEmployees}</strong> users affected
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingDown className="h-3.5 w-3.5 text-rose-500" />
                      <strong className="text-foreground">{formatCurrency(signal.productivityLossMonthly)}/mo</strong> drag
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0">
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] text-muted-foreground uppercase font-medium">Confidence</span>
                    <div className="text-sm font-bold text-foreground">{signal.confidence}%</div>
                  </div>
                  <Button size="sm" className="bg-primary text-primary-foreground" onClick={() => onInvestigateSignal(signal)}>
                    <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                    Investigate Root Cause
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredSignals.length === 0 && (
          <div className="text-center py-12 rounded-xl border bg-muted/20 text-muted-foreground text-sm">
            No friction signals matched your filter query.
          </div>
        )}
      </div>
    </div>
  );
}
