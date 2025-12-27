/**
 * Chat UI utilities for rendering messages and UI elements
 */

import { parseMarkdown } from "./markdown.js";

const ICONS = {
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>`,
  ai: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>`,
};

export class ChatUI {
  /**
   * Create an element with optional class and HTML content
   */
  createElement(tag, className, html) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (html) element.innerHTML = html;
    return element;
  }

  /**
   * Add a message to the chat container
   */
  addMessage(container, role, text) {
    // Remove welcome message if present
    container.querySelector(".welcome-message")?.remove();

    const isUser = role === "user";
    const messageDiv = this.createElement(
      "div",
      `message ${isUser ? "user" : "ai"}-message`
    );

    const avatar = this.createElement(
      "div",
      "message-avatar",
      isUser ? ICONS.user : ICONS.ai
    );

    const content = this.createElement("div", "message-content");
    if (isUser) {
      content.textContent = text;
    } else {
      // Parse markdown for AI responses
      content.innerHTML = parseMarkdown(text);
    }

    messageDiv.append(avatar, content);
    container.append(messageDiv);
    container.scrollTop = container.scrollHeight;
  }

  /**
   * Show or hide loading indicator
   */
  showLoading(container, show) {
    if (!show) {
      document.getElementById("loading-indicator")?.remove();
      return;
    }

    // Remove welcome message if present
    container.querySelector(".welcome-message")?.remove();

    const loading = this.createElement("div", "loading");
    loading.id = "loading-indicator";

    const avatar = this.createElement("div", "message-avatar", ICONS.ai);
    const content = this.createElement(
      "div",
      "loading-content",
      '<div class="loading-dots"><span></span><span></span><span></span></div>'
    );

    loading.append(avatar, content);
    container.append(loading);
    container.scrollTop = container.scrollHeight;
  }
}
