const PORT = Number(Bun.env.PORT) || 8080;
const MODEL = Bun.env.LLM_MODEL_NAME || "unknown";
const LLM_URL = `${(Bun.env.LLM_MODEL_URL || "").replace(/\/+$/, "")}/chat/completions`;

type Msg = { role: string; content: string };

const callLLM = async (msg: string, history: Msg[] = []): Promise<string> => {
  const messages: Msg[] = [
    { role: "system", content: "You are a helpful assistant. Use markdown: headers, bullets, bold, code blocks." },
    ...history, { role: "user", content: msg }
  ];

  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(LLM_URL, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: MODEL, messages }), signal: AbortSignal.timeout(30000)
      });
      if (!res.ok) throw new Error(`API ${res.status}`);
      const data = await res.json();
      if (data?.choices?.[0]) return data.choices[0].message.content.trim();
      throw new Error("No choices");
    } catch (e) { if (i === 2) throw e; await Bun.sleep(2 ** i * 1000); }
  }
  throw new Error("Failed");
};

const mime: Record<string, string> = {
  ".html": "text/html", ".css": "text/css", ".js": "application/javascript",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml"
};

Bun.serve({
  port: PORT,
  async fetch(req) {
    const { pathname } = new URL(req.url);

    if (pathname === "/health") return Response.json({ status: "ok" });

    if (pathname === "/api/chat" && req.method === "POST") {
      try {
        const { message, history } = await req.json();
        if (!message || typeof message !== "string" || message.length > 4000)
          return Response.json({ error: "Invalid message" }, { status: 400 });

        if (message === "!modelinfo") return Response.json({ model: MODEL });

        const validHistory = (history || []).filter((m: Msg) => m?.role && m?.content);
        const response = await callLLM(message.trim(), validHistory);
        return Response.json({ response });
      } catch (e) {
        console.error(e);
        return Response.json({ error: "LLM error" }, { status: 500 });
      }
    }

    const path = pathname === "/" ? "/index.html" : pathname;
    const file = Bun.file(import.meta.dir + path);
    if (await file.exists()) {
      return new Response(file, { headers: { "Content-Type": mime[path.slice(path.lastIndexOf("."))] || "application/octet-stream" } });
    }
    return new Response("Not Found", { status: 404 });
  }
});

console.log(`Server: http://localhost:${PORT} | Model: ${MODEL}`);
