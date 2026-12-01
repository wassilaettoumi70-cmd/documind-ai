import { Sparkles } from "lucide-react";

function ChatMessage({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-9 h-9 shrink-0 rounded-xl bg-primary flex items-center justify-center">
          <Sparkles className="text-white" size={16} />
        </div>
      )}

      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-primary text-white rounded-br-md"
            : "bg-surface border border-line rounded-bl-md"
        }`}
      >
        {content}
      </div>
    </div>
  );
}

export default ChatMessage;