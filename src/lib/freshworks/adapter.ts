export interface FreshworksTicketPayload {
  id: number;
  subject: string;
  description_text: string;
  status: number;
  status_label: string;
  priority: number;
  priority_label: string;
  requester_name: string;
  requester_email: string;
  group_name: string;
  created_at: string;
  updated_at: string;
  tags: string[];
}

export interface FreshworksTicketHistoryPayload {
  ticketId: number;
  totalHandoffs: number;
  elapsedHours: number;
  timeline: Array<{
    timestamp: string;
    event: string;
    actor: string;
    note: string;
  }>;
}

export interface FreshworksUpdateTicketArgs {
  ticketId: number;
  priority?: number;
  groupId?: number;
  groupName?: string;
  status?: number;
}

export interface FreshworksAddReplyArgs {
  ticketId: number;
  body: string;
  private?: boolean;
}

export interface FreshworksEscalateArgs {
  ticketId: number;
  targetTier: string;
  reason: string;
}

export type FreshworksAdapterMode = "LIVE" | "SIMULATED" | "UNAVAILABLE";

export interface FreshworksAdapter {
  readonly mode: FreshworksAdapterMode;
  readonly modeReason: string;
  getTicket(ticketId: number): Promise<{ ok: boolean; data: FreshworksTicketPayload; error?: string }>;
  getTicketHistory(ticketId: number): Promise<{ ok: boolean; data: FreshworksTicketHistoryPayload; error?: string }>;
  updateTicket(args: FreshworksUpdateTicketArgs): Promise<{ ok: boolean; data: Record<string, unknown>; error?: string }>;
  addReply(args: FreshworksAddReplyArgs): Promise<{ ok: boolean; data: Record<string, unknown>; error?: string }>;
  escalateTicket(args: FreshworksEscalateArgs): Promise<{ ok: boolean; data: Record<string, unknown>; error?: string }>;
}

export class FreshworksSandboxAdapter implements FreshworksAdapter {
  public readonly mode: FreshworksAdapterMode = "SIMULATED";
  public readonly modeReason =
    "Running in browser sandbox mode. Live Freshworks API credentials are kept securely server-side and are not configured in this prototype environment.";

  public async getTicket(ticketId: number) {
    return {
      ok: true,
      data: {
        id: ticketId,
        subject: "VPN Access Request - Remote Developer Environment",
        description_text: "Need global VPN credentials for staging cluster and telemetry portal.",
        status: 2,
        status_label: "Open",
        priority: 2,
        priority_label: "Medium",
        requester_name: "Alex Rivera (Demo Employee)",
        requester_email: "alex.rivera@acme.internal",
        group_name: "General IT Queue",
        created_at: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
        updated_at: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
        tags: ["access-request", "vpn", "pending-approval", "synthetic-demo"],
      },
    };
  }

  public async getTicketHistory(ticketId: number) {
    return {
      ok: true,
      data: {
        ticketId,
        totalHandoffs: 4,
        elapsedHours: 72,
        timeline: [
          { timestamp: "72h ago", event: "Ticket Created", actor: "Alex Rivera (Demo Employee)", note: "Submitted request via Portal" },
          { timestamp: "54h ago", event: "Reassigned to Tier-1 Triage", actor: "System Router", note: "Standard intake rule" },
          { timestamp: "36h ago", event: "Reassigned to Manager Approval", actor: "Sarah Jenkins (Tier-1)", note: "Routing for departmental sign-off" },
          { timestamp: "18h ago", event: "Approved & Reassigned to IT Helpdesk", actor: "David Kim (Manager)", note: "Approval granted, pending provisioning" },
          { timestamp: "Current", event: "Idle in IT Helpdesk Queue", actor: "Unassigned", note: "Waiting in general queue for 18h" },
        ],
      },
    };
  }

  public async updateTicket(args: FreshworksUpdateTicketArgs) {
    return {
      ok: true,
      data: {
        id: args.ticketId,
        updated_at: new Date().toISOString(),
        priority: args.priority ?? 3,
        group_name: args.groupName ?? "IT Access Team",
        status: args.status ?? 2,
        fr_escalated: true,
      },
    };
  }

  public async addReply(args: FreshworksAddReplyArgs) {
    return {
      ok: true,
      data: {
        ticketId: args.ticketId,
        noteId: Math.floor(100000 + Math.random() * 900000),
        isPrivate: args.private ?? false,
        bodySnippet: String(args.body).slice(0, 100) + "...",
        createdAt: new Date().toISOString(),
      },
    };
  }

  public async escalateTicket(args: FreshworksEscalateArgs) {
    return {
      ok: true,
      data: {
        ticketId: args.ticketId,
        escalated: true,
        targetTier: args.targetTier,
        escalatedAt: new Date().toISOString(),
        reason: args.reason,
      },
    };
  }
}

export const defaultFreshworksAdapter: FreshworksAdapter = new FreshworksSandboxAdapter();
