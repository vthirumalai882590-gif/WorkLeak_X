import type { MCPToolCall, MCPToolDefinition, ToolExecutionContext, ToolExecutionResult } from "../../types/mcp";
import { workleakTools } from "./workleakTools";
import { freshworksTools } from "./freshworksTools";
import { jiraTools } from "./jiraTools";
import { githubTools } from "./githubTools";
import { calendarTools } from "./calendarTools";

const allRegisteredTools = [
  ...workleakTools,
  ...freshworksTools,
  ...jiraTools,
  ...githubTools,
  ...calendarTools,
];

export class MCPRegistry {
  private static instance: MCPRegistry;
  private toolsMap = new Map<string, typeof allRegisteredTools[number]>();
  private executionLog: MCPToolCall[] = [];

  private constructor() {
    allRegisteredTools.forEach((tool) => {
      this.toolsMap.set(tool.definition.name, tool);
    });
  }

  public static getInstance(): MCPRegistry {
    if (!MCPRegistry.instance) {
      MCPRegistry.instance = new MCPRegistry();
    }
    return MCPRegistry.instance;
  }

  public listTools(): MCPToolDefinition[] {
    return Array.from(this.toolsMap.values()).map((t) => t.definition);
  }

  public getTool(name: string): MCPToolDefinition | undefined {
    return this.toolsMap.get(name)?.definition;
  }

  public async executeTool(
    toolName: string,
    args: Record<string, unknown>,
    context: ToolExecutionContext
  ): Promise<{ result: ToolExecutionResult; toolCall: MCPToolCall }> {
    const tool = this.toolsMap.get(toolName);
    const startTime = performance.now();
    const toolCallId = `tc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    if (!tool) {
      const errorResult: ToolExecutionResult = {
        ok: false,
        error: `Tool '${toolName}' is not registered in the MCP Registry.`,
        isSimulated: true,
      };

      const toolCall: MCPToolCall = {
        toolCallId,
        agentRunId: context.agentRunId,
        toolName,
        targetSystem: "workleak",
        arguments: args,
        result: errorResult,
        status: "error",
        timestamp: new Date().toISOString(),
        executionDurationMs: 0,
        riskLevel: "LOW",
        isSimulated: true,
      };

      this.executionLog.unshift(toolCall);
      return { result: errorResult, toolCall };
    }

    try {
      const result = await tool.execute(args, context);
      const duration = Math.round(performance.now() - startTime);

      const toolCall: MCPToolCall = {
        toolCallId,
        agentRunId: context.agentRunId,
        toolName,
        targetSystem: tool.definition.category,
        arguments: args,
        result,
        status: result.ok ? "success" : "error",
        timestamp: new Date().toISOString(),
        executionDurationMs: duration,
        riskLevel: tool.definition.riskLevel,
        isSimulated: result.isSimulated,
      };

      this.executionLog.unshift(toolCall);
      return { result, toolCall };
    } catch (err) {
      const duration = Math.round(performance.now() - startTime);
      const errorResult: ToolExecutionResult = {
        ok: false,
        error: err instanceof Error ? err.message : "Unknown execution failure",
        isSimulated: true,
      };

      const toolCall: MCPToolCall = {
        toolCallId,
        agentRunId: context.agentRunId,
        toolName,
        targetSystem: tool.definition.category,
        arguments: args,
        result: errorResult,
        status: "error",
        timestamp: new Date().toISOString(),
        executionDurationMs: duration,
        riskLevel: tool.definition.riskLevel,
        isSimulated: true,
      };

      this.executionLog.unshift(toolCall);
      return { result: errorResult, toolCall };
    }
  }

  public getExecutionLog(): MCPToolCall[] {
    return [...this.executionLog];
  }

  public clearLog(): void {
    this.executionLog = [];
  }
}

export const mcpRegistry = MCPRegistry.getInstance();
