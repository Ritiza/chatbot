Nimbus — Minimal MERN AI Chatbot (demo)

This archive contains a runnable minimal MERN scaffold demonstrating:
- Provider-agnostic backend architecture (includes a Mock provider and OpenAI-ready stub)
- SSE streaming endpoint (/api/chat/stream)
- MongoDB persistence (messages & sessions)
- React frontend that consumes SSE and shows streamed assistant text

Quick start (requires Docker & Docker Compose):
1. Copy `api/.env.example` to `api/.env` and set values (for demo you can keep defaults).
2. From the project root run: `docker compose up --build`
3. Open http://localhost:3000

Notes:
- The backend includes a MOCK provider that streams deterministic chunks. To use OpenAI replace the provider implementation and set OPENAI_API_KEY in `api/.env`.
- This is a minimal demo focusing on architecture and streaming; extend for production use (auth, quotas, safety rules, tests, etc.).
