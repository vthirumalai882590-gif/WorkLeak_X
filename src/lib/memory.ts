import type { OrganizationalFrictionMemoryItem, ShortTermMemoryEntry, TaskMemoryEntry } from "../types/memory";

export class OrganizationalMemoryStore {
  private static instance: OrganizationalMemoryStore;
  private shortTermMemory: ShortTermMemoryEntry[] = [];
  private taskMemories: Map<string, TaskMemoryEntry> = new Map();
  private organizationalFrictionMemory: OrganizationalFrictionMemoryItem[] = [
    {
      id: "mem-01",
      patternKey: "vpn_manual_approval_routing",
      fingerprint: "Approval Black Hole",
      team: "IT Operations",
      recurringFrequency: 31,
      averageDelayHours: 72,
      provenInterventions: [
        {
          actionType: "route_ticket",
          targetSystem: "freshworks",
          successRate: 0.96,
          averageRecoveryHours: 60,
          sampleActionPlan: "Bypass Tier-1 triage and assign directly to IT Access Team queue.",
          timesApplied: 28,
        },
      ],
      failedInterventions: [
        {
          actionType: "notify_manager_slack",
          reason: "Managers still experienced 18h average delay due to context switching.",
        },
      ],
      lastEncountered: new Date().toISOString(),
    },
    {
      id: "mem-02",
      patternKey: "pr_review_stalemate",
      fingerprint: "PR Waiting Room",
      team: "Engineering Core",
      recurringFrequency: 18,
      averageDelayHours: 48,
      provenInterventions: [
        {
          actionType: "reassign_pr_reviewer",
          targetSystem: "github",
          successRate: 0.91,
          averageRecoveryHours: 36,
          sampleActionPlan: "Reassign to secondary on-call reviewer when primary exceeds 24h idle threshold.",
          timesApplied: 15,
        },
      ],
      failedInterventions: [],
      lastEncountered: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: "mem-03",
      patternKey: "duplicate_sync_meeting",
      fingerprint: "Meeting Gravity Well",
      team: "Product & Design",
      recurringFrequency: 12,
      averageDelayHours: 8,
      provenInterventions: [
        {
          actionType: "automate_workflow",
          targetSystem: "slack",
          successRate: 0.88,
          averageRecoveryHours: 8,
          sampleActionPlan: "Convert weekly 45m status sync to async Slack Geekbot summary.",
          timesApplied: 9,
        },
      ],
      failedInterventions: [],
      lastEncountered: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
  ];

  private constructor() {}

  public static getInstance(): OrganizationalMemoryStore {
    if (!OrganizationalMemoryStore.instance) {
      OrganizationalMemoryStore.instance = new OrganizationalMemoryStore();
    }
    return OrganizationalMemoryStore.instance;
  }

  public getOrganizationalPatterns(): OrganizationalFrictionMemoryItem[] {
    return [...this.organizationalFrictionMemory];
  }

  public addShortTermEntry(entry: ShortTermMemoryEntry) {
    this.shortTermMemory.push(entry);
    if (this.shortTermMemory.length > 50) this.shortTermMemory.shift();
  }

  public getShortTermEntries(): ShortTermMemoryEntry[] {
    return [...this.shortTermMemory];
  }

  public recordLearnedOutcome(patternKey: string, actionType: string, targetSystem: string, recoveryHours: number) {
    const existing = this.organizationalFrictionMemory.find((m) => m.patternKey === patternKey);
    if (existing) {
      const intervention = existing.provenInterventions.find((i) => i.actionType === actionType);
      if (intervention) {
        intervention.timesApplied += 1;
        intervention.averageRecoveryHours = Math.round((intervention.averageRecoveryHours + recoveryHours) / 2);
      } else {
        existing.provenInterventions.push({
          actionType,
          targetSystem,
          successRate: 1.0,
          averageRecoveryHours: recoveryHours,
          sampleActionPlan: `Autonomous resolution executed on ${targetSystem}`,
          timesApplied: 1,
        });
      }
      existing.lastEncountered = new Date().toISOString();
    }
  }
}

export const organizationalMemory = OrganizationalMemoryStore.getInstance();
