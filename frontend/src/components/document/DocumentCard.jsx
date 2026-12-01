import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { projects } from "../../data/mockData";

function DocumentCard({ document }) {
  const project = projects.find((p) => p.id === document.projectId);
  const date = new Date(document.date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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
        <p className="text-xs text-muted mt-1">
          {project?.name} · {document.pages} pages
        </p>
      </div>

      <span className="text-xs text-muted shrink-0">{date}</span>
    </Link>
  );
}

export default DocumentCard;