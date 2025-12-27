import { handleChat } from "./api/chat";
import { config } from "./config";
import { serveStatic } from "./static";

Bun.serve({
  port: config.port,
  async fetch(req) {
    const { pathname } = new URL(req.url);

    // Health check endpoint
    if (pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    // API routes
    if (pathname === "/api/chat" && req.method === "POST") {
      return handleChat(req);
    }

    // Serve static files
    return serveStatic(pathname);
  },
});

console.log(`Server: http://localhost:${config.port} | Model: ${config.model}`);
