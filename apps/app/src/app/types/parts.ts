import type { Part } from "@opencode-ai/sdk/v2/client";

/**
 * Narrowing helper for OpenCode message parts where `type === "tool"`.
 * The SDK `Part` union does not expose tool state fields; we keep them explicit here.
 */
export type ToolPart = Part & {
  type: "tool";
  state?: Record<string, unknown>;
  tool?: string;
};

/**
 * @returns Whether {@link part} is a tool part with optional `state` / `tool` fields.
 */
export const isToolPart = (part: Part): part is ToolPart => part.type === "tool";
