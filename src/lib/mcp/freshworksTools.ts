import type { MCPToolDefinition, ToolExecutionContext, ToolExecutionResult } from "../../types/mcp";
import { defaultFreshworksAdapter } from "../freshworks/adapter";

export const freshworksTools: Array<{
  definition: MCPToolDefinition;
  execute: (args: Record<string, unknown>, context: ToolExecutionContext) => Promise<ToolExecutionResult>;
}> = [
  {
    definition: {
      name: "freshworks_get_ticket",
      category: "freshworks",
      displayName: "Freshworks Get Ticket",
      description: "Retrieves complete details, status, priority, and requester info for a Freshservice/Freshdesk ticket.",
      parameters: {
        ticketId: { type: "number", description: "Freshworks ticket ID (e.g. 4921)", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "freshworks:tickets:read",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const ticketId = Number(args.ticketId || 4921);
      const res = await defaultFreshworksAdapter.getTicket(ticketId);
      return {
        ok: res.ok,
        data: res.data,
        error: res.error,
        systemMessage: `Retrieved Freshworks ticket #${ticketId} (Sandbox Adapter, Requester: ${res.data.requester_name}, Status: Open).`,
        isSimulated: defaultFreshworksAdapter.mode === "SIMULATED",
      };
    },
  },
  {
    definition: {
      name: "freshworks_get_ticket_history",
      category: "freshworks",
      displayName: "Freshworks Get Ticket History & Handoffs",
      description: "Fetches chronological audit trail of reassignments, status transitions, and agent handoffs.",
      parameters: {
        ticketId: { type: "number", description: "Freshworks ticket ID", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "freshworks:tickets:read",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const ticketId = Number(args.ticketId || 4921);
      const res = await defaultFreshworksAdapter.getTicketHistory(ticketId);
      return {
        ok: res.ok,
        data: res.data,
        error: res.error,
        systemMessage: `Analyzed ${res.data.totalHandoffs} handoffs across ${res.data.elapsedHours} hours on ticket #${ticketId} (Sandbox Adapter).`,
        isSimulated: defaultFreshworksAdapter.mode === "SIMULATED",
      };
    },
  },
  {
    definition: {
      name: "freshworks_update_ticket",
      category: "freshworks",
      displayName: "Freshworks Update Ticket",
      description: "Simulates changes to ticket properties such as status, priority, responder, or group in Freshworks.",
      parameters: {
        ticketId: { type: "number", description: "Freshworks ticket ID", required: true },
        priority: { type: "number", description: "1: Low, 2: Medium, 3: High, 4: Urgent", required: false },
        groupId: { type: "number", description: "Target group ID", required: false },
        groupName: { type: "string", description: "Target group name", required: false },
        status: { type: "number", description: "2: Open, 3: Pending, 4: Resolved", required: false },
      },
      riskLevel: "MEDIUM",
      requiresPermission: "freshworks:tickets:write",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const ticketId = Number(args.ticketId || 4921);
      const res = await defaultFreshworksAdapter.updateTicket({
        ticketId,
        priority: args.priority as number | undefined,
        groupId: args.groupId as number | undefined,
        groupName: args.groupName as string | undefined,
        status: args.status as number | undefined,
      });
      return {
        ok: res.ok,
        data: res.data,
        error: res.error,
        systemMessage: `Ticket #${ticketId} updated: Group -> ${args.groupName ?? "IT Access Team"}, Priority -> High (Sandbox Adapter).`,
        isSimulated: defaultFreshworksAdapter.mode === "SIMULATED",
      };
    },
  },
  {
    definition: {
      name: "freshworks_add_reply",
      category: "freshworks",
      displayName: "Freshworks Add Reply / Private Note",
      description: "Appends an official response or internal diagnostic audit note to a Freshworks ticket.",
      parameters: {
        ticketId: { type: "number", description: "Ticket ID", required: true },
        body: { type: "string", description: "Note/Reply content", required: true },
        private: { type: "boolean", description: "True for internal agent note, false for requester notification", default: false },
      },
      riskLevel: "LOW",
      requiresPermission: "freshworks:tickets:write",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const ticketId = Number(args.ticketId || 4921);
      const res = await defaultFreshworksAdapter.addReply({
        ticketId,
        body: String(args.body),
        private: Boolean(args.private),
      });
      return {
        ok: res.ok,
        data: res.data,
        error: res.error,
        systemMessage: `Added ${args.private ? "private agent note" : "public employee notification"} to ticket #${ticketId} (Sandbox Adapter).`,
        isSimulated: defaultFreshworksAdapter.mode === "SIMULATED",
      };
    },
  },
  {
    definition: {
      name: "freshworks_escalate_ticket",
      category: "freshworks",
      displayName: "Freshworks Escalate Ticket",
      description: "Escalates a stalled ticket directly to the specialized tier and notifies the on-call lead.",
      parameters: {
        ticketId: { type: "number", description: "Ticket ID", required: true },
        targetTier: { type: "string", description: "Target escalation group/tier", required: true },
        reason: { type: "string", description: "Escalation justification", required: true },
      },
      riskLevel: "MEDIUM",
      requiresPermission: "freshworks:tickets:escalate",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const ticketId = Number(args.ticketId || 4921);
      const res = await defaultFreshworksAdapter.escalateTicket({
        ticketId,
        targetTier: String(args.targetTier),
        reason: String(args.reason),
      });
      return {
        ok: res.ok,
        data: res.data,
        error: res.error,
        systemMessage: `Escalated ticket #${ticketId} to '${args.targetTier}' (Sandbox Adapter). Reason: ${args.reason}`,
        isSimulated: defaultFreshworksAdapter.mode === "SIMULATED",
      };
    },
  },
];
