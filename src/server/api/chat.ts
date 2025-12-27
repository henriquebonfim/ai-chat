import { config } from "../config";
import { callLLM } from "../services/llm";
import type { Message } from "../types";

export async function handleChat(req: Request): Promise<Response> {
  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== "string" || message.length > 4000) {
      return Response.json({ error: "Invalid message" }, { status: 400 });
    }

    // Special command to get model info
    if (message === "!modelinfo") {
      return Response.json({ model: config.model });
    }

    const validHistory = (history || []).filter(
      (m: Message) => m?.role && m?.content
    );
    const response = await callLLM(message.trim(), validHistory);

    return Response.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ error: "LLM error" }, { status: 500 });
  }
}
