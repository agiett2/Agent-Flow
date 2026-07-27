import { useCallback, useState, type FormEvent } from "react";
import type { ChatMessage } from "../types/chat";
import { sendMessageToLLM } from "../api/chat.api";

export function useChat() {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [modelName, setModelName] = useState("gbt");
  const sendMessage = useCallback(
    async (event?: FormEvent) => {
      event?.preventDefault();

      const trimmed = message.trim();
      if (!trimmed || loading) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        message: trimmed,
      };

      setHistory((prev) => [...prev, userMessage]);
      setMessage("");
      setLoading(true);
      setError(null);
      setModelName(modelName);

      try {
        // await new Promise((resolve) => setTimeout(resolve, 1500))
        const response = await sendMessageToLLM(message, modelName);

        const botMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: "bot",
          message: response.reply,
          // modelName: response?.modedName
          // content:
          //   'This is a template response. Connect your API to enable real chat.',
        };

        setHistory((prev) => [...prev, botMessage]);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Failed to send message. Please try again.");
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    },
    [message, loading]
  );

  return {
    history,
    loading,
    error,
    message,
    setMessage,
    sendMessage,
  };
}
