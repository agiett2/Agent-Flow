# AI Chat

AI Chat is a full-stack chatbot with retrieval-augmented generation (RAG). It
uses a local FAQ knowledge base to find relevant context before asking an AI
model to generate a response.

## What the application includes

- A responsive chat interface with conversation history, loading states,
  automatic scrolling, and error feedback
- A React and TypeScript frontend styled with Tailwind CSS
- An Express API that validates and processes chat requests
- OpenAI and Google Gemini providers for text generation and embeddings
- RAG retrieval that embeds FAQ answers, ranks them with cosine similarity,
  and adds the two closest matches to the model prompt
- JSON knowledge-base files that can be updated with application-specific
  questions and answers

The frontend currently uses OpenAI by default. The backend can also route
requests to Gemini based on the `modelName` sent to the chat API.

## Technology

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Bootstrap Icons

### Backend

- Node.js
- Express 5
- OpenAI API
- Google Gemini API
- Cosine-similarity retrieval

## Project structure

```text
AI-CHAT/
├── ml-chatbot/                  # React frontend
│   └── src/
│       ├── api/                 # Backend API client
│       ├── components/          # Chat UI
│       ├── hooks/               # Chat state and request handling
│       └── types/               # TypeScript data types
└── ml-chatbot-backend/          # Express backend
    ├── data/                    # FAQ and knowledge-base JSON files
    ├── src/
    │   ├── chatRouter.js        # Chat endpoint and provider selection
    │   ├── geminiProvider.js    # Gemini generation and embeddings
    │   ├── openaiProvider.js    # OpenAI generation and embeddings
    │   └── rag.js               # Retrieval and prompt preparation
    └── server.js                # API server entry point
```

## Getting started

### Prerequisites

- Node.js
- An OpenAI API key and/or a Google Gemini API key

### 1. Configure the backend

Create `ml-chatbot-backend/.env`:

```env
PORT=3000
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=your_openai_model
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
```

Install dependencies and start the server:

```bash
cd ml-chatbot-backend
npm install
npm run dev
```

### 2. Configure the frontend

Create `ml-chatbot/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Install dependencies and start the application:

```bash
cd ml-chatbot
npm install
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173`.

## API

### `POST /api/chat`

Request:

```json
{
  "message": "What is the refund policy?",
  "modelName": "gbt"
}
```

`modelName: "gbt"` selects OpenAI; other values currently select Gemini.

Response:

```json
{
  "reply": "You can return an item within 30 days of purchase..."
}
```

## Knowledge base

The active RAG data is stored in
`ml-chatbot-backend/data/faq.json`. Each entry contains a `question` and an
`answer`. The backend currently embeds the answers on every chat request and
uses the two most similar entries as context.
