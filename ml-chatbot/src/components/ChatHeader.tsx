function ChatHeader() {
  return (
    <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-5 py-4 dark:border-gray-700 dark:bg-gray-800">
      <i
        className="bi bi-chat-dots-fill text-2xl text-teal-500"
        aria-hidden="true"
      />
      <div>
        <h1 className="text-lg font-semibold">Agiet AI Chat</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Your AI assistant
        </p>
      </div>
    </header>
  );
}

export default ChatHeader;
