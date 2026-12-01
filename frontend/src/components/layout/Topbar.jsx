import { Search, Zap, HelpCircle } from "lucide-react";

function Topbar() {
  return (
    <header className="h-24 bg-white border-b border-line flex items-center justify-between px-12">
      <div className="flex items-center gap-3 w-[540px] border border-line rounded-2xl px-5 py-3 bg-surface">
        <Search size={20} className="text-muted" />
        <input
          type="text"
          placeholder="Rechercher dans vos documents..."
          className="flex-1 bg-transparent outline-none text-sm"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 bg-primary-light text-primary font-bold px-5 py-3 rounded-2xl cursor-pointer">
          <Zap size={18} />
          Passer à Pro
        </button>
        <button className="w-11 h-11 rounded-full border border-line flex items-center justify-center text-muted cursor-pointer">
          <HelpCircle size={20} />
        </button>
      </div>
    </header>
  );
}

export default Topbar;