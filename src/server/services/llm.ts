import { config } from "../config";
import type { Message } from "../types";

const SYSTEM_PROMPT =
  "You are a helpful assistant. Use markdown: headers, bullets, bold, code blocks.";
const MAX_RETRIES = 3;
const TIMEOUT_MS = 30000;

export async function callLLM(
  userMessage: string,
  history: Message[] = []
): Promise<string> {
  const messages: Message[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history,
    { role: "user", content: userMessage },
  ];

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const response = await fetch(config.llmUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: config.model, messages }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`API responded with status ${response.status}`);
      }

      const data = await response.json();

      if (data?.choices?.[0]) {
        return data.choices[0].message.content.trim();
      }

      throw new Error("No choices in response");
    } catch (error) {
      if (attempt === MAX_RETRIES - 1) {
        throw error;
      }
      // Exponential backoff
      await Bun.sleep(2 ** attempt * 1000);
    }
  }

  throw new Error("Failed after maximum retries");
}
