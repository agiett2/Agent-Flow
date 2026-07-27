import { useEffect, useRef } from "react";
import type { ChatMessage } from "../types/chat";

interface ChatMessagesProps {
  loading: boolean;
  history: ChatMessage[];
  error: string | null;
  message: string;
}

const ChatMessages = ({
  message,
  loading,
  history,
  error,
}: ChatMessagesProps) => {
  const msgEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    msgEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [loading, message]);

  return (
    <div className="chatContainer flex-1 space-y-4 overflow-y-auto px-4 py-6 sm:px-6">
      {history.length === 0 && !loading && (
        <div className="flex h-full flex-col justify-center items-center">
          <i
            className="bi bi-chat-square-text text-6xl mb-4 opacity-50"
            aria-hidden="true"
          />
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Start the conversation by typing a message...
          </p>
        </div>
      )}

      {history.map((msg: ChatMessage) => (
        <div
          key={msg.id}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div className="flex flex-col items-start min-w-[8%]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {msg.role === "user"
                ? "You"
                : msg.modelName
                  ? msg.modelName
                  : "Bot"}
            </p>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed  ${
                msg.role === "user"
                  ? "bg-teal-600"
                  : "bg-gray-200 text-gray-900 dark:bg-gray-800 dark:text-gray-100"
              }`}
            >
              {msg.message}
            </div>
          </div>
        </div>
      ))}

      {loading && (
        <>
          <div className="flex justify-start">
            <div className="max-w-[85%] space-y-2 sm:max-w-[75%]">
              <p className="animate-pulse text-sm text-gray-500 dark:text-gray-400">
                Bot is typing...
              </p>
              <div className="space-y-2 rounded-2xl bg-gray-200 px-4 py-3 dark:bg-gray-800">
                <div className="h-2.5 w-48 animate-pulse rounded-full bg-gray-300 dark:bg-gray-600" />
                <div className="h-2.5 w-36 animate-pulse rounded-full bg-gray-300 dark:bg-gray-600" />
                <div className="h-2.5 w-28 animate-pulse rounded-full bg-gray-300 dark:bg-gray-600" />
              </div>
            </div>
          </div>
        </>
      )}

      {error && (
        <p className="text-center text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      <div ref={msgEndRef} />
    </div>
  );
};

export default ChatMessages;
