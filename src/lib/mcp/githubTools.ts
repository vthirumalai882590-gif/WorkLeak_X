import type { MCPToolDefinition, ToolExecutionContext, ToolExecutionResult } from "../../types/mcp";

export const githubTools: Array<{
  definition: MCPToolDefinition;
  execute: (args: Record<string, unknown>, context: ToolExecutionContext) => Promise<ToolExecutionResult>;
}> = [
  {
    definition: {
      name: "github_get_pull_request",
      category: "github",
      displayName: "GitHub Get Pull Request",
      description: "Fetches review wait time, approval state, and comment threads for engineering pull requests.",
      parameters: {
        prNumber: { type: "number", description: "Pull request number", required: true },
        repo: { type: "string", description: "Repository full name (e.g. acme/api-core)", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "github:read",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const prNumber = Number(args.prNumber || 142);
      return {
        ok: true,
        data: {
          number: prNumber,
          repo: args.repo || "acme/api-core",
          title: "feat(auth): add automated SSO and token rotation",
          author: "dev-lead",
          state: "open",
          reviewWaitHours: 48,
          reworkCycles: 3,
          requestedReviewers: ["sec-team"],
        },
        systemMessage: `Retrieved PR #${prNumber} on ${args.repo || "acme/api-core"}: 48h review delay.`,
        isSimulated: true,
      };
    },
  },
];
