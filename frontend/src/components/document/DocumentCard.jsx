import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

function formatSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

function DocumentCard({ document }) {
  const date = new Date(document.createdAt || document.date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const details = [
    document.pages ? `${document.pages} pages` : null,
    formatSize(document.size),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      to={`/documents/${document.id}`}
      className="flex items-center gap-4 bg-white border border-line rounded-2xl p-5 hover:border-primary transition"
    >
      <div className="w-12 h-12 shrink-0 rounded-xl bg-primary-light flex items-center justify-center">
        <FileText className="text-primary" size={22} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold truncate">{document.title}</p>
        {details && <p className="text-xs text-muted mt-1">{details}</p>}
      </div>

      <span className="text-xs text-muted shrink-0">{date}</span>
    </Link>
  );
}

export default DocumentCard;