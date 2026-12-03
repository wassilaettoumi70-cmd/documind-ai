import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { getMessages, sendMessage } from "../../services/documentService";
import { getErrorMessage } from "../../services/api";

const GREETING =
  "Bonjour ! Posez-moi une question sur ce document et je vous répondrai à partir de son contenu.";

function ChatPanel({ documentId }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  // Jbed l-historique mnin yt-ftah l-onglet
  useEffect(() => {
    let cancelled = false;

    getMessages(documentId)
      .then((data) => {
        if (!cancelled) setMessages(data.messages);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [documentId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const handleSend = async (text) => {
    const tempId = `tmp-${Date.now()}`;
    setMessages((prev) => [...prev, { id: tempId, role: "user", content: text }]);
    setSending(true);
    setError("");

    try {
      const data = await sendMessage(documentId, text);
      setMessages((prev) => [...prev, data.answer]);
    } catch (err) {
      // Backend ma sjjelch had l-su2al, donc n7ydouh
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[520px]">
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-4">
        {loading && <p className="text-sm text-muted">Chargement...</p>}

        {!loading && messages.length === 0 && (
          <ChatMessage role="assistant" content={GREETING} />
        )}

        {messages.map((m) => (
          <ChatMessage key={m.id} role={m.role} content={m.content} />
        ))}

        {sending && <p className="text-sm text-muted">L'IA réfléchit...</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}

        <div ref={bottomRef} />
      </div>

      <div className="p-6 border-t border-line">
        <ChatInput onSend={handleSend} disabled={sending || loading} />
      </div>
    </div>
  );
}

export default ChatPanel;