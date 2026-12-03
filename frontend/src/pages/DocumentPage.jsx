import { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import DocumentPreview from "../components/document/DocumentPreview";
import DocumentTabs from "../components/document/DocumentTabs";
import EmptyState from "../components/ui/EmptyState";
import { getDocument, summarizeDocument } from "../services/documentService";
import { getErrorMessage } from "../services/api";

function DocumentPage() {
  const { id } = useParams();
  const [doc, setDoc] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState("");

  const loadSummary = useCallback(async () => {
    try {
      setSummaryLoading(true);
      setSummaryError("");
      const data = await summarizeDocument(id);
      setSummary(data.summary);
    } catch (err) {
      setSummaryError(getErrorMessage(err));
    } finally {
      setSummaryLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError("");
        setSummary(null);
        const data = await getDocument(id);
        if (cancelled) return;

        setDoc(data.document);
        setLoading(false);

        // Résumé déjà généré ? Nst3mloh. Sinon n-talbouh mn l-IA
        if (data.document.summary && data.document.summary.short) {
          setSummary(data.document.summary);
        } else {
          loadSummary();
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err));
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [id, loadSummary]);

  if (loading) return <p className="text-sm text-muted">Chargement...</p>;
  if (error || !doc) return <EmptyState message={error || "Document introuvable."} />;

  return (
    <div>
      <Link to="/documents" className="flex items-center gap-2 text-sm text-muted mb-6">
        <ArrowLeft size={16} />
        Retour aux documents
      </Link>

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_3fr] gap-8">
        <DocumentPreview document={doc} />
        <DocumentTabs
          documentId={doc.id}
          summary={summary}
          summaryLoading={summaryLoading}
          summaryError={summaryError}
          onRetry={loadSummary}
        />
      </div>
    </div>
  );
}

export default DocumentPage;