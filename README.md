# 🤖 AI Docker Chat

A lightweight, real-time chatbot with context window web application built with [Bun](https://bun.sh) that connects to local LLM services via Docker Model Runner.

![Chat Screenshot](image.png)
![History Screenshot](chat.png)
![Docker Architecture](docker.png)

---

## ✨ Features

- 🚀 **Fast & Lightweight** — Built with Bun for blazing-fast performance
- 🐳 **Docker-Ready** — One-command deployment with Docker Compose
- 💬 **Real-time Chat** — Streaming-ready chat interface with markdown support
- 🔄 **Conversation History** — Maintains context across messages (last 20 exchanges)
- 🎨 **Modern UI** — Clean, responsive design with dark theme
- 🔌 **Model Agnostic** — Works with any OpenAI-compatible LLM API

---

## 📋 Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (with Model Runner enabled)
- [Bun](https://bun.sh) (for local development only)

---

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd ai-docker-chat

# Start the application with your preferred model
LLM_MODEL_NAME=ai/gemma3:4B docker compose up --build
```

The app will be available at **http://localhost:8080**

### Local Development

```bash
# Install dependencies
bun install

# Set environment variables
export LLM_MODEL_URL="http://localhost:8080/engines/llama.cpp/v1"
export LLM_MODEL_NAME="ai/gemma3:4B"

# Run in development mode (with hot reload)
bun run dev

# Or run in production mode
bun run start
```

---

## ⚙️ Configuration

| Variable         | Description      | Default   |
| ---------------- | ---------------- | --------- |
| `PORT`           | Server port      | `8080`    |
| `LLM_MODEL_URL`  | LLM API base URL | —         |
| `LLM_MODEL_NAME` | Model identifier | `unknown` |

---

## 📁 Project Structure

```
ai-docker-chat/
├── src/
│   ├── server/              # Backend server code
│   │   ├── index.ts         # Server entry point
│   │   ├── config.ts        # Configuration management
│   │   ├── static.ts        # Static file serving
│   │   ├── types.ts         # TypeScript type definitions
│   │   ├── api/
│   │   │   └── chat.ts      # Chat API endpoint
│   │   └── services/
│   │       └── llm.ts       # LLM service integration
│   └── public/              # Frontend static files
│       ├── index.html       # Chat UI template
│       ├── css/
│       │   └── style.css    # Application styles
│       └── js/
│           ├── app.js       # Main application entry
│           ├── chat-ui.js   # UI rendering utilities
│           └── chat-api.js  # API client
├── Dockerfile               # Container build configuration
├── compose.yml              # Docker Compose orchestration
├── tsconfig.json            # TypeScript configuration
├── .prettierrc              # Code formatting config
├── .env.example             # Environment template
└── package.json             # Project metadata & scripts
```

---

## 🔌 API Reference

### Health Check

```http
GET /health
```

**Response:**

```json
{ "status": "ok" }
```

### Chat Endpoint

```http
POST /api/chat
Content-Type: application/json

{
  "message": "Hello, how are you?",
  "history": [
    { "role": "user", "content": "Previous message" },
    { "role": "assistant", "content": "Previous response" }
  ]
}
```

**Response:**

```json
{ "response": "I'm doing well! How can I help you today?" }
```

---

## 🛠️ Available Scripts

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `bun run start`        | Start production server          |
| `bun run dev`          | Start dev server with hot reload |
| `bun run typecheck`    | Run TypeScript type checking     |
| `bun run format`       | Format code with Prettier        |
| `bun run format:check` | Check code formatting            |

---

## 🐳 Docker Commands

```bash
# Start the stack
docker compose up --build

# Start in detached mode
docker compose up -d

# View logs
docker compose logs -f app

# Stop and remove containers
docker compose down

# Enable watch mode for development
docker compose watch
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

<p align="center">
  Built with ❤️ using <a href="https://bun.sh">Bun</a> and <a href="https://docker.com">Docker</a>
</p>
