import { useState } from "react";
import { Send } from "lucide-react";

function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="flex items-center gap-3 border border-line rounded-2xl px-4 py-2 bg-white">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Posez une question sur ce document..."
        className="flex-1 outline-none text-sm py-2"
      />
      <button
        onClick={handleSubmit}
        disabled={disabled || !value.trim()}
        className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Send size={18} />
      </button>
    </div>
  );
}

export default ChatInput;