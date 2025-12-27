import { ChatAPI } from "./chat-api.js";
import { ChatUI } from "./chat-ui.js";

// Initialize application
const chatUI = new ChatUI();
const chatAPI = new ChatAPI();

// DOM elements
const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const modelName = document.getElementById("model-name");

// Chat history
let history = [];

// Auto-resize textarea
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 200) + "px";
});

// Send on Enter (without Shift)
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Send button click
sendButton.addEventListener("click", sendMessage);

async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  // Add user message to UI
  chatUI.addMessage(chatBox, "user", message);

  // Clear input
  input.value = "";
  input.style.height = "auto";

  // Disable input while processing
  input.disabled = true;
  sendButton.disabled = true;

  // Show loading indicator
  chatUI.showLoading(chatBox, true);

  try {
    const response = await chatAPI.sendMessage(message, history);

    if (response.error) {
      chatUI.addMessage(chatBox, "ai", "Sorry, an error occurred.");
    } else {
      chatUI.addMessage(chatBox, "ai", response.response);

      // Update history (keep last 20 messages)
      history.push(
        { role: "user", content: message },
        { role: "assistant", content: response.response }
      );
      history = history.slice(-20);
    }
  } catch {
    chatUI.addMessage(chatBox, "ai", "Request failed. Please try again.");
  }

  // Hide loading and re-enable input
  chatUI.showLoading(chatBox, false);
  input.disabled = false;
  sendButton.disabled = false;
  input.focus();
}

// Load model name on startup
async function init() {
  try {
    const response = await chatAPI.getModelInfo();
    modelName.textContent = response.model || "AI";
  } catch {
    modelName.textContent = "AI";
  }
}

init();
