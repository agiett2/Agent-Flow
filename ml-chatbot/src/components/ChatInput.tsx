import type { FormEvent } from "react";

interface ChatInputProps {
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  sendMessage: (event?: FormEvent) => Promise<void>;
}
const ChatInput = ({ message, loading, setMessage, sendMessage }: ChatInputProps) => {
  return (
        <form
          onSubmit={sendMessage}
          className="flex items-center gap-3 border-t border-gray-200 bg-white px-4 py-4 dark:border-gray-700 dark:bg-gray-800 sm:px-6"
        >
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type your message..."
            disabled={loading}
            className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:border-teal-500"
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="bi bi-send-fill text-lg" aria-hidden="true" />
          </button>
        </form>
  );
}

export default ChatInput;
