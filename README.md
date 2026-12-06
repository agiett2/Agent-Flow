# Agent-Flow

Agent-Flow is a learning workspace with a React chat client and two Node.js
backends:

- `ml-chatbot-backend`: a retrieval-augmented generation (RAG) API supporting
  OpenAI and Google Gemini
- `agentic-app-backend`: a TypeScript API with Gemini chat, sample customer and
  order resources, and weather lookup

All provider credentials stay server-side and are loaded from ignored `.env`
files.

## Features

- Chat interface with conversation history, loading states, automatic
  scrolling, and error feedback
- Express APIs with request-size limits, security headers, origin allowlists,
  and rate limits on paid provider routes
- Switchable RAG provider (OpenAI or Gemini) chosen per request
- RAG over `faq.json`: answers are embedded, ranked by cosine similarity, and
  the top two matches are added to the prompt as context
- TypeScript agentic API with Gemini, mock customer/order data, and weather
- HTTPS-only weather-provider requests

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, Bootstrap Icons |
| Backends | Node.js, Express 5, TypeScript/JavaScript, Helmet, express-rate-limit |
| AI/RAG | OpenAI, Google Gemini, cosine-similarity retrieval |

## Project structure

```text
AgentFlow/
├── ml-chatbot/                  # React frontend (Vite)
│   ├── .env.example             # Safe frontend configuration template
│   └── src/
│       ├── api/chat.api.ts      # Calls POST /api/chat
│       ├── components/          # Chat, header, messages, input
│       ├── hooks/useChat.ts     # Chat state and request handling
│       └── types/               # TypeScript types
├── ml-chatbot-backend/          # JavaScript RAG backend
│   ├── .env.example             # RAG backend configuration template
│   ├── data/
│   │   ├── faq.json             # Knowledge base used for RAG
│   │   └── knowledgeBase.json   # Used only by the simple (non-embedding) prompt
│   ├── src/
│   │   ├── chatRouter.js        # POST /api/chat and provider selection
│   │   ├── geminiProvider.js    # Gemini generation + embeddings
│   │   ├── openaiProvider.js    # OpenAI generation + embeddings
│   │   └── rag.js               # FAQ loading, ranking, prompt building
│   └── server.js                # Server entry point
└── agentic-app-backend/         # TypeScript agentic API
    ├── .env.example             # Agentic backend configuration template
    └── src/
        ├── controllers/         # HTTP request validation and responses
        ├── data/                # Synthetic sample customer/order data
        ├── routes/              # Chat, customer, order, and weather routes
        ├── services/            # Gemini, weather, customer, and order logic
        └── index.ts             # Hardened Express server entry point
```

## How it works

```text
Browser ──POST /api/chat──▶ chatRouter
                              1. embed the user message
                              2. embed every FAQ answer in faq.json
                              3. rank answers by cosine similarity, keep top 2
                              4. build a prompt: instructions + context + question
                              5. generate a reply with the selected provider
Browser ◀────{ reply }─────────┘
```

Embedding models: OpenAI `text-embedding-3-small`, Gemini `gemini-embedding-2`.
The generation model for each provider comes from your environment variables.

## Getting started

### Prerequisites

- Node.js 20.6 or newer (the backend uses `node --env-file`)
- An OpenAI API key and/or a Google Gemini API key

### 1. RAG backend

Copy the safe environment template, then replace its placeholders locally:

```bash
cd ml-chatbot-backend
cp .env.example .env
npm install
npm run dev
```

The RAG API listens on `http://localhost:3000` by default.

### 2. Frontend

```bash
cd ml-chatbot
cp .env.example .env
npm install
npm run dev
```

Open the URL Vite prints, normally `http://localhost:5173`. To use another
port: `npm run dev -- --port 4200`.

Other frontend scripts: `npm run build` (type-check and build), `npm run lint`,
`npm run preview`.

### 3. Agentic backend

The agentic API defaults to port `3001` in its example configuration so both
backends can run at once:

```bash
cd agentic-app-backend
cp .env.example .env
npm install
npm run dev
```

Set `GEMINI_API_KEY`, `GEMINI_MODEL`, and `WEATHER_API_KEY` in the local
`.env`. The customer and order endpoints use synthetic sample data.

`ALLOWED_ORIGINS` is a comma-separated allowlist. Add only trusted frontend
origins and never use `*`. `PAID_API_RATE_LIMIT` controls paid AI/weather
requests per IP during each 15-minute window.

## API

### `POST /api/chat`

Request body:

| Field | Type | Description |
| --- | --- | --- |
| `message` | string | Required; 1–4,000 characters. |
| `modelName` | string | Required; either `"openai"` or `"gemini"`. |

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is your refund policy?", "modelName": "openai"}'
```

Success (`200`):

```json
{ "reply": "You can return any item within 30 days of purchase..." }
```

The frontend uses OpenAI by default. Provider model names and credentials come
only from the backend environment; callers cannot supply arbitrary model IDs.

### Agentic API

- `POST /api/chat` — Gemini chat (`{ "message": "..." }`)
- `GET /api/customers?limit=10` — synthetic customer records
- `GET /api/customers/:id` — one synthetic customer
- `GET /api/orders?limit=10` — synthetic order records
- `GET /api/orders/:id` — one synthetic order
- `GET /api/weather?q=London` — current weather via WeatherAPI over HTTPS

## Customizing the knowledge base

Edit `ml-chatbot-backend/data/faq.json`, a JSON array of objects:

```json
[
  { "question": "What is our refund policy?", "answer": "You can return any item within 30 days..." }
]
```

Only the `answer` text is embedded and matched, so write answers that contain
the terms users are likely to ask about. The file is re-read on every request,
so changes take effect without a restart. The bundled entries are sample data;
replace them with your own content.

## Security before deployment

- Never commit `.env` files. Commit only `.env.example` placeholders.
- Use new, project-scoped API keys with provider-side quotas and restrictions.
- Rotate a key immediately if it was committed, logged, or shared; deleting it
  from Git does not revoke it.
- Set `ALLOWED_ORIGINS` to the exact production frontend origins.
- Keep provider keys on the server. Variables prefixed with `VITE_` are public
  in the browser bundle and must never contain secrets.
- Put production APIs behind HTTPS and an infrastructure-level rate limiter.

Both backends apply Helmet security headers, JSON body-size limits, explicit
CORS allowlists, and per-IP rate limits. Paid API routes have a stricter limit.

## Known limitations

- **FAQ embeddings are recomputed on every request.** This costs one embedding
  call over the whole FAQ per message, and gets slower and more expensive as
  the FAQ grows. Caching the vectors is the natural next improvement.
- **No conversation memory.** Each request contains only the latest message.
- The in-memory rate limiter does not coordinate limits across multiple server
  instances; use a shared store or gateway in a scaled deployment.
- The APIs do not include end-user authentication.
- There are no automated tests yet.
