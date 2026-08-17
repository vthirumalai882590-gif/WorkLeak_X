import type { ExperienceSignal } from "../types";

export interface EXScoreBreakdown {
  overallScore: number; // 0 - 100
  grade: "A+" | "A" | "B" | "C" | "D" | "F";
  dimensions: {
    resolutionSpeed: { score: number; weight: number; label: string; detail: string };
    handoffFriction: { score: number; weight: number; label: string; detail: string };
    ownershipClarity: { score: number; weight: number; label: string; detail: string };
    reworkFrequency: { score: number; weight: number; label: string; detail: string };
    meetingHealth: { score: number; weight: number; label: string; detail: string };
  };
  keyDragFactors: string[];
  summary: string;
}

export function calculateEXScore(
  signals: ExperienceSignal[],
  totalWorkflowsScanned: number = 100
): EXScoreBreakdown {
  if (!signals || signals.length === 0) {
    return {
      overallScore: 88,
      grade: "A",
      dimensions: {
        resolutionSpeed: { score: 90, weight: 0.3, label: "Resolution Velocity", detail: "Requests resolve within acceptable SLA thresholds." },
        handoffFriction: { score: 86, weight: 0.25, label: "Handoff Efficiency", detail: "Minimal cross-team bouncing." },
        ownershipClarity: { score: 92, weight: 0.2, label: "Ownership Clarity", detail: "Clear accountable owners for incoming requests." },
        reworkFrequency: { score: 85, weight: 0.15, label: "Rework & Blockers", detail: "Low repetition of rejected/re-opened tasks." },
        meetingHealth: { score: 87, weight: 0.1, label: "Meeting Overhead", detail: "Healthy ratio of focus hours to collaboration." },
      },
      keyDragFactors: ["Baseline metrics look stable across departments."],
      summary: "Employee Experience Health is Strong with minimal detected friction.",
    };
  }

  // Aggregate signal metrics
  let totalWaitHours = 0;
  let totalHandoffs = 0;
  let criticalCount = 0;
  let highCount = 0;

  signals.forEach((sig) => {
    totalWaitHours += sig.waitingHours;
    totalHandoffs += sig.handoffsCount;
    if (sig.severity === "Critical") criticalCount++;
    else if (sig.severity === "High") highCount++;
  });

  const signalDragCount = signals.length;
  const avgWait = totalWaitHours / Math.max(1, signalDragCount);
  const avgHandoffs = totalHandoffs / Math.max(1, signalDragCount);

  // Speed score (100 is best, penalize for wait hours > 24)
  const resolutionSpeedScore = Math.max(20, Math.min(100, Math.round(100 - (avgWait > 24 ? (avgWait - 24) * 0.8 : avgWait * 0.5) - criticalCount * 4)));

  // Handoff score (100 is best, penalize for > 2 handoffs)
  const handoffScore = Math.max(20, Math.min(100, Math.round(100 - (avgHandoffs * 12) - highCount * 3)));

  // Ownership score
  const ownershipScore = Math.max(25, Math.min(100, Math.round(100 - (criticalCount * 7 + highCount * 4))));

  // Rework score
  const reworkScore = Math.max(30, Math.min(100, Math.round(100 - (signals.filter(s => s.fingerprint === "Rework Loop" || s.fingerprint === "Blocked Work Queue").length * 15))));

  // Meeting health score
  const meetingScore = Math.max(35, Math.min(100, Math.round(100 - (signals.filter(s => s.fingerprint === "Meeting Gravity Well").length * 12))));

  const overall = Math.round(
    resolutionSpeedScore * 0.3 +
    handoffScore * 0.25 +
    ownershipScore * 0.2 +
    reworkScore * 0.15 +
    meetingScore * 0.1
  );

  let grade: EXScoreBreakdown["grade"] = "F";
  if (overall >= 90) grade = "A+";
  else if (overall >= 80) grade = "A";
  else if (overall >= 70) grade = "B";
  else if (overall >= 60) grade = "C";
  else if (overall >= 50) grade = "D";

  const keyDragFactors: string[] = [];
  if (avgWait > 36) keyDragFactors.push(`Average request latency (${Math.round(avgWait)}h) exceeds SLA benchmark.`);
  if (avgHandoffs >= 3) keyDragFactors.push(`Excessive handoffs (${avgHandoffs.toFixed(1)} hops per request) causing context loss.`);
  if (criticalCount > 0) keyDragFactors.push(`${criticalCount} Critical friction bottlenecks currently unresolved.`);
  if (keyDragFactors.length === 0) keyDragFactors.push("Friction primarily isolated to approval queue handoffs.");

  return {
    overallScore: overall,
    grade,
    dimensions: {
      resolutionSpeed: {
        score: resolutionSpeedScore,
        weight: 0.3,
        label: "Resolution Velocity",
        detail: `Average wait time is ${Math.round(avgWait)} hours across flagged workflows.`,
      },
      handoffFriction: {
        score: handoffScore,
        weight: 0.25,
        label: "Handoff Efficiency",
        detail: `Average handoff hops: ${avgHandoffs.toFixed(1)} per flagged case.`,
      },
      ownershipClarity: {
        score: ownershipScore,
        weight: 0.2,
        label: "Ownership Clarity",
        detail: `${criticalCount + highCount} signals involve ambiguous ownership assignment.`,
      },
      reworkFrequency: {
        score: reworkScore,
        weight: 0.15,
        label: "Rework & Blockers",
        detail: "Measures repeated revisions and blocked tasks.",
      },
      meetingHealth: {
        score: meetingScore,
        weight: 0.1,
        label: "Meeting Overhead",
        detail: "Measures recurring collaboration burden without clear outcomes.",
      },
    },
    keyDragFactors,
    summary: `${signals.length} active friction signals across ${totalWorkflowsScanned} scanned items.`,
  };
}
