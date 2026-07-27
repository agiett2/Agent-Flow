import { useChat } from "../hooks/useChat";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

function Chat() {
  const { history, loading, error, message, setMessage, sendMessage } =
    useChat();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <div className="flex h-[calc(100vh-2rem)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900">
        <ChatHeader />
        <ChatMessages
          loading={loading}
          history={history}
          error={error}
          message={message}
        />
        <ChatInput
          message={message}
          loading={loading}
          setMessage={setMessage}
          sendMessage={sendMessage}
        />
      </div>
    </div>
  );
}

export default Chat;
