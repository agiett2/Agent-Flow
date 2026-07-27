export type ChatMessage = {
  id: string;
  role: "user" | "bot";
  message: string;
  modelName?: string;
};

export interface LLMResponse {
  reply: string;
}
