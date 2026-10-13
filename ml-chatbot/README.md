# AI Chat frontend

React 19 + TypeScript + Vite + Tailwind CSS chat interface. It sends messages
to the backend in [`../ml-chatbot-backend`](../ml-chatbot-backend). See the
[root README](../README.md) for the full project overview and API details.

## Setup

Create `.env`:

```env
VITE_API_URL=http://localhost:3000
```

```bash
npm install
npm run dev
```

Use a different port with `npm run dev -- --port 4200`.

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the Vite dev server      |
| `npm run build`   | Type-check and build to `dist` |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Run ESLint                     |

## Source layout

- `src/api/chat.api.ts`: `POST /api/chat` client
- `src/hooks/useChat.ts`: message state, loading, and error handling
- `src/components/`: `Chat`, `ChatHeader`, `ChatMessages`, `ChatInput`
- `src/types/chat.ts`: shared types
