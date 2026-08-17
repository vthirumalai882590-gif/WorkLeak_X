import type { MCPToolDefinition, ToolExecutionContext, ToolExecutionResult } from "../../types/mcp";

export const calendarTools: Array<{
  definition: MCPToolDefinition;
  execute: (args: Record<string, unknown>, context: ToolExecutionContext) => Promise<ToolExecutionResult>;
}> = [
  {
    definition: {
      name: "calendar_get_meeting_metrics",
      category: "calendar",
      displayName: "Calendar Get Meeting Metrics",
      description: "Analyzes recurring team calendars for duplicate topics and zero-action meetings.",
      parameters: {
        team: { type: "string", description: "Team identifier (e.g. Engineering, IT)", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "calendar:read",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      return {
        ok: true,
        data: {
          team: args.team || "Engineering",
          totalMeetingHoursMonthly: 120,
          duplicateMeetingsDetected: 4,
          estimatedLostHours: 28,
          zeroActionRatio: "35%",
        },
        systemMessage: `Analyzed calendar metrics for ${args.team}: 28 wasted attendee-hours identified.`,
        isSimulated: true,
      };
    },
  },
];
