import type { MCPToolDefinition, ToolExecutionContext, ToolExecutionResult } from "../../types/mcp";

export const jiraTools: Array<{
  definition: MCPToolDefinition;
  execute: (args: Record<string, unknown>, context: ToolExecutionContext) => Promise<ToolExecutionResult>;
}> = [
  {
    definition: {
      name: "jira_search_issue",
      category: "jira",
      displayName: "Jira Search Issue",
      description: "Searches Jira tickets for related technical blockers or duplicate bugs.",
      parameters: {
        jql: { type: "string", description: "JQL search query", required: true },
      },
      riskLevel: "LOW",
      requiresPermission: "jira:read",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      return {
        ok: true,
        data: {
          total: 2,
          issues: [
            { key: "OPS-891", summary: "Automate VPN profile provisioning script", status: "In Progress", assignee: "IT SecOps" },
            { key: "OPS-764", summary: "VPN Gateway certificate renewal delay", status: "Done", assignee: "Infrastructure" },
          ],
        },
        systemMessage: `Found 2 related Jira issues for query: ${args.jql}`,
        isSimulated: true,
      };
    },
  },
  {
    definition: {
      name: "jira_create_issue",
      category: "jira",
      displayName: "Jira Create Issue",
      description: "Generates an engineering or operations ticket for workflow automation.",
      parameters: {
        projectKey: { type: "string", description: "Project Key (e.g. IT, OPS, ENG)", required: true },
        summary: { type: "string", description: "Issue summary", required: true },
        description: { type: "string", description: "Issue details and remediation plan", required: true },
        issueType: { type: "string", description: "Task, Bug, Improvement, Story", default: "Task" },
      },
      riskLevel: "MEDIUM",
      requiresPermission: "jira:write",
      isSimulatedDefault: true,
    },
    execute: async (args) => {
      const issueKey = `${args.projectKey || "IT"}-${Math.floor(1000 + Math.random() * 9000)}`;
      return {
        ok: true,
        data: {
          key: issueKey,
          summary: args.summary,
          status: "To Do",
          url: `https://acme.atlassian.net/browse/${issueKey}`,
          createdAt: new Date().toISOString(),
        },
        systemMessage: `Created Jira issue ${issueKey}: "${args.summary}"`,
        isSimulated: true,
      };
    },
  },
];
