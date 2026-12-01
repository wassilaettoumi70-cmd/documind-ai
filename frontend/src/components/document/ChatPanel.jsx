import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    content: "Bonjour ! Posez-moi une question sur ce document et je vous répondrai à partir de son contenu.",
  },
];

function ChatPanel() {
  const [messages, setMessages] = useState(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = (text) => {
    const userMessage = { id: Date.now(), role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Réponse fictive (sera remplacée par l'appel API au backend)
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: "Ceci est une réponse de test. Bientôt, la vraie réponse viendra de l'IA.",
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[520px]">
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-4">
        {messages.map((m) => (
          <ChatMessage key={m.id} role={m.role} content={m.content} />
        ))}

        {isLoading && (
          <p className="text-sm text-muted">L'IA réfléchit...</p>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="p-6 border-t border-line">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}

export default ChatPanel;