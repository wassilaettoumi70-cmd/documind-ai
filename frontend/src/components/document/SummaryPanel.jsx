import { useState } from "react";
import { Sparkles } from "lucide-react";
import SummaryPoint from "./SummaryPoint";

function SummaryPanel({ summary }) {
  const [mode, setMode] = useState("short");
  const points = summary[mode];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
            <Sparkles className="text-white" size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-widest text-primary uppercase">
              Généré par l'IA
            </p>
            <h2 className="text-xl font-extrabold">L'essentiel en quelques points</h2>
          </div>
        </div>

        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="border border-line rounded-xl px-3 py-2 text-xs text-muted bg-surface outline-none cursor-pointer"
        >
          <option value="short">Résumé court</option>
          <option value="long">Résumé détaillé</option>
        </select>
      </div>

      <div>
        {points.map((p, index) => (
          <SummaryPoint key={p.title} number={index + 1} title={p.title} text={p.text} />
        ))}
      </div>
    </div>
  );
}

export default SummaryPanel;