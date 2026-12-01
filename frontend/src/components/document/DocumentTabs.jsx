import { useState } from "react";
import { Sparkles, MessageSquare } from "lucide-react";
import SummaryPanel from "./SummaryPanel";
import ChatPanel from "./ChatPanel";
const tabs = [
  { id: "summary", label: "Résumé", icon: Sparkles },
  { id: "chat", label: "Poser une question", icon: MessageSquare },

]
function DocumentTabs({ document }) {
  const [activeTab, setActiveTab] = useState("summary");

  return (
    <div className="bg-white border border-line rounded-3xl overflow-hidden">
      <div className="flex border-b border-line px-4">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-6 py-5 text-sm font-semibold border-b-2 -mb-px cursor-pointer ${
              activeTab === id
                ? "border-primary text-primary"
                : "border-transparent text-muted"
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>

      {activeTab === "summary" && <SummaryPanel summary={document.summary} />}

      {activeTab === "chat" && <ChatPanel />}
    </div>
  );
}

export default DocumentTabs;