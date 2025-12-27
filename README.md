# 🤖 AI Docker Chat

A lightweight, real-time chatbot web application built with [Flask](https://flask.palletsprojects.com/) that connects to local LLM services via Docker Model Runner.

![Chat Screenshot](image.png)
![Docker Architecture](docker.png)

---

## ✨ Features

- 🐍 **Python/Flask** — Clean, modular Python backend
- 🐳 **Docker-Ready** — One-command deployment with Docker Compose
- 💬 **Real-time Chat** — Chat interface with markdown support
- 🔄 **Conversation History** — Maintains context across messages (last 20 exchanges)
- 🎨 **Modern UI** — Clean, responsive design
- 🔌 **Model Agnostic** — Works with any OpenAI-compatible LLM API
- 📚 **API Documentation** — Swagger UI included

---

## 📋 Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (with Model Runner enabled)
- [Python 3.11+](https://python.org) (for local development only)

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

The app will be available at **http://localhost:8081**

### Local Development

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export LLM_MODEL_URL="http://localhost:8080/engines/llama.cpp/v1"
export LLM_MODEL_NAME="ai/gemma3:4B"

# Run the application
python main.py
```

---

## ⚙️ Configuration

| Variable         | Description        | Default   |
| ---------------- | ------------------ | --------- |
| `PORT`           | Server port        | `8081`    |
| `DEBUG`          | Enable debug mode  | `false`   |
| `LOG_LEVEL`      | Logging level      | `INFO`    |
| `LLM_MODEL_URL`  | LLM API base URL   | —         |
| `LLM_MODEL_NAME` | Model identifier   | —         |

---

## 📁 Project Structure

```
ai-docker-chat/
├── src/
│   └── app/                     # Application package
│       ├── __init__.py          # Flask app factory
│       ├── config.py            # Configuration management
│       ├── routes/              # Route handlers
│       │   ├── __init__.py
│       │   ├── api.py           # API endpoints (/api/chat, /api/health)
│       │   └── pages.py         # Page routes (/, /preview)
│       └── services/            # Business logic
│           ├── __init__.py
│           └── llm.py           # LLM service integration
├── templates/                   # Jinja2 HTML templates
│   ├── index.html               # Chat UI
│   └── preview.html             # UI preview page
├── static/                      # Static assets
│   ├── favicon.ico
│   ├── robots.txt
│   └── swagger.json             # API documentation
├── main.py                      # Application entry point
├── requirements.txt             # Python dependencies
├── pyproject.toml               # Project configuration
├── Dockerfile                   # Container build configuration
├── compose.yml                  # Docker Compose orchestration
├── .env.example                 # Environment template
└── README.md                    # This file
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

## 🛠️ Available Commands

| Command                         | Description                       |
| ------------------------------- | --------------------------------- |
| `python main.py`                | Start the application             |
| `pip install -r requirements.txt` | Install dependencies            |
| `pip install -e ".[dev]"`       | Install with dev dependencies     |
| `black .`                       | Format code                       |
| `ruff check .`                  | Lint code                         |
| `mypy src/`                     | Type check                        |
| `pytest`                        | Run tests                         |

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
  Built with ❤️ using <a href="https://flask.palletsprojects.com/">Flask</a> and <a href="https://docker.com">Docker</a>
</p>
