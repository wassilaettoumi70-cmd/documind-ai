import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import DocumentPreview from "../components/document/DocumentPreview";
import DocumentTabs from "../components/document/DocumentTabs";
import EmptyState from "../components/ui/EmptyState";
import { documents, currentDocument } from "../data/mockData";

function DocumentPage() {
  const { id } = useParams();
  const found = documents.find((d) => d.id === Number(id));

  if (!found) return <EmptyState message="Document introuvable." />;

  // Résumé fictif: sera remplacé par les données du backend
  const doc = { ...currentDocument, title: found.title };

  return (
    <div>
      <Link to="/documents" className="flex items-center gap-2 text-sm text-muted mb-6">
        <ArrowLeft size={16} />
        Retour aux documents
      </Link>

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_3fr] gap-8">
        <DocumentPreview document={doc} />
        <DocumentTabs document={doc} />
      </div>
    </div>
  );
}

export default DocumentPage;