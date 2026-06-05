export type AiRole = "system" | "user" | "assistant" | "tool";

export interface AiMessage {
  role: AiRole;
  content: string;
}

export interface AiToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export interface ChatProvider {
  id: string;
  name: string;
  send(messages: AiMessage[], tools?: AiToolDefinition[]): Promise<string>;
}
