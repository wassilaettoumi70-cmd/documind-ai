import { MoreHorizontal } from "lucide-react";

function DocumentPreview({ document }) {
  const coverTitle = document.title.replace(/\.pdf$/i, "").toUpperCase();

  return (
    <div className="bg-white border border-line rounded-3xl overflow-hidden">
      <div className="flex items-start justify-between p-6 border-b border-line">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-widest text-muted uppercase mb-2">
            Document en cours
          </p>
          <p className="font-bold break-words">{document.title}</p>
        </div>
        <button className="text-muted cursor-pointer">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="bg-surface p-8 flex justify-center">
        <div className="w-64 aspect-[3/4] rounded-lg bg-gradient-to-br from-primary to-indigo-900 p-6 flex flex-col justify-end shadow-xl overflow-hidden">
          <p className="text-white text-xl font-extrabold leading-tight break-words">
            {coverTitle}
          </p>
        </div>
      </div>
    </div>
  );
}

export default DocumentPreview;