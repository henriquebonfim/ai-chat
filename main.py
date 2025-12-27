import os
import time

import requests
from flask import Flask, jsonify, render_template, request

PORT = int(os.getenv("PORT", 8081))
MODEL = os.getenv("LLM_MODEL_NAME", "")
LLM_URL = f"{os.getenv('LLM_MODEL_URL', '').rstrip('/')}/chat/completions"

app = Flask(__name__, template_folder="templates", static_folder="static")


def call_llm(msg: str, history: list = None) -> str:
    messages = [
        {
            "role": "system",
            "content": "You are a helpful assistant. Use markdown formatting.",
        }
    ]
    messages += [
        {"role": m["role"], "content": m["content"]}
        for m in (history or [])
        if m.get("role") and m.get("content")
    ]
    messages.append({"role": "user", "content": msg})

    for i in range(3):
        try:
            r = requests.post(
                LLM_URL, json={"model": MODEL, "messages": messages}, timeout=30
            )
            r.raise_for_status()
            return r.json()["choices"][0]["message"]["content"].strip()
        except Exception as e:
            if i == 2:
                raise e
            time.sleep(2**i)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/health")
def health():
    return jsonify(status="ok")


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.json or {}
    msg = data.get("message", "")
    if not msg or not isinstance(msg, str) or len(msg) > 4000:
        return jsonify(error="Invalid message"), 400
    if msg == "!modelinfo":
        return jsonify(model=MODEL)
    try:
        return jsonify(response=call_llm(msg, data.get("history", [])))
    except Exception as e:
        app.logger.error(f"LLM error: {e}")
        return jsonify(error="LLM error"), 500


if __name__ == "__main__":
    print(f"Server: http://localhost:{PORT} | Model: {MODEL}")
    app.run(host="0.0.0.0", port=PORT, debug=os.getenv("DEBUG", "").lower() == "true")
