export const config = {
  port: Number(Bun.env.PORT) || 8080,
  model: Bun.env.LLM_MODEL_NAME || "unknown",
  llmUrl: `${(Bun.env.LLM_MODEL_URL || "").replace(/\/+$/, "")}/chat/completions`,
} as const;
