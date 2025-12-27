/**
 * API client for chat functionality
 */

const API_TIMEOUT = 60000;

export class ChatAPI {
  /**
   * Send a chat message to the server
   */
  async sendMessage(message, history = []) {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
      signal: AbortSignal.timeout(API_TIMEOUT),
    });

    return response.json();
  }

  /**
   * Get model information from the server
   */
  async getModelInfo() {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "!modelinfo" }),
    });

    return response.json();
  }
}
