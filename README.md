# AI Chat

AI Chat is a full-stack chatbot with retrieval-augmented generation (RAG). For
each message, the backend looks up the most relevant entries in a local FAQ
file and includes them in the prompt sent to OpenAI or Google Gemini.

## Features

- Chat interface with conversation history, loading states, automatic
  scrolling, and error feedback
- Express API with a single chat endpoint
- Switchable LLM provider (OpenAI or Gemini) chosen per request
- RAG over `faq.json`: answers are embedded, ranked by cosine similarity, and
  the top two matches are added to the prompt as context
- If the FAQ has no relevant answer, the model is told to say so and then
  answer from general knowledge

## Tech stack

| Layer    | Tools                                                                 |
| -------- | --------------------------------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, Bootstrap Icons           |
| Backend  | Node.js, Express 5, `openai`, `@google/genai`, `compute-cosine-similarity` |

## Project structure

```text
AI-CHAT/
├── ml-chatbot/                  # React frontend (Vite)
│   └── src/
│       ├── api/chat.api.ts      # Calls POST /api/chat
│       ├── components/          # Chat, header, messages, input
│       ├── hooks/useChat.ts     # Chat state and request handling
│       └── types/               # TypeScript types
└── ml-chatbot-backend/          # Express backend
    ├── data/
    │   ├── faq.json             # Knowledge base used for RAG
    │   └── knowledgeBase.json   # Used only by the simple (non-embedding) prompt
    ├── src/
    │   ├── chatRouter.js        # POST /api/chat and provider selection
    │   ├── geminiProvider.js    # Gemini generation + embeddings
    │   ├── openaiProvider.js    # OpenAI generation + embeddings
    │   └── rag.js               # FAQ loading, ranking, prompt building
    └── server.js                # Server entry point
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

### 1. Backend

Create `ml-chatbot-backend/.env`:

```env
PORT=3000

# Needed to use OpenAI
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=your_openai_model

# Needed to use Gemini
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
```

You only need the key and model for the provider(s) you plan to use. A missing
key or model makes requests to that provider fail with a 500.

```bash
cd ml-chatbot-backend
npm install
npm run dev     # auto-restarts on changes
# or: npm start
```

The server listens on `http://localhost:3000` by default. `GET /` returns a
plain-text health message.

### 2. Frontend

Create `ml-chatbot/.env`:

```env
VITE_API_URL=http://localhost:3000
```

```bash
cd ml-chatbot
npm install
npm run dev
```

Open the URL Vite prints, normally `http://localhost:5173`. To use another
port: `npm run dev -- --port 4200`.

Other frontend scripts: `npm run build` (type-check and build), `npm run lint`,
`npm run preview`.

## API

### `POST /api/chat`

Request body:

| Field       | Type   | Description                                                        |
| ----------- | ------ | ------------------------------------------------------------------ |
| `message`   | string | Required. The user's question.                                     |
| `modelName` | string | `"gbt"` selects OpenAI. Any other value (or none) selects Gemini.  |

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is your refund policy?", "modelName": "gbt"}'
```

Success (`200`):

```json
{ "reply": "You can return any item within 30 days of purchase..." }
```

Errors:

- `400` `{ "error": "Message is required" }` when `message` is missing
- `500` `{ "error": "Internal server error" }` for provider, configuration, or
  knowledge-base failures (details are logged on the server)

The frontend currently sends `"gbt"`, so it uses OpenAI by default.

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

## Known limitations

- **FAQ embeddings are recomputed on every request.** This costs one embedding
  call over the whole FAQ per message, and gets slower and more expensive as
  the FAQ grows. Caching the vectors is the natural next improvement.
- **No conversation memory.** Each request contains only the latest message.
- **CORS is open to all origins** and the API has no authentication or rate
  limiting. Restrict both before exposing it publicly.
- The server logs user messages, prompts, and embedding vectors to the console.
- There are no automated tests yet.
