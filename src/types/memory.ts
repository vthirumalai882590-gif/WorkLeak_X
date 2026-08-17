export interface ShortTermMemoryEntry {
  sessionId: string;
  timestamp: string;
  role: "employee" | "assistant" | "system" | "tool";
  content: string;
  metadata?: Record<string, unknown>;
}

export interface TaskMemoryEntry {
  taskId: string;
  signalId?: string;
  currentObjective: string;
  collectedFacts: Array<{
    category: string;
    fact: string;
    source: string;
    confidence: number;
  }>;
  intermediateHypotheses: string[];
  pendingQuestions: string[];
}

export interface OrganizationalFrictionMemoryItem {
  id: string;
  patternKey: string;
  fingerprint: string;
  team: string;
  recurringFrequency: number;
  averageDelayHours: number;
  provenInterventions: Array<{
    actionType: string;
    targetSystem: string;
    successRate: number;
    averageRecoveryHours: number;
    sampleActionPlan: string;
    timesApplied: number;
  }>;
  failedInterventions: Array<{
    actionType: string;
    reason: string;
  }>;
  lastEncountered: string;
}
