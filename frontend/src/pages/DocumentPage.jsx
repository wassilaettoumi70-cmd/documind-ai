import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
import DocumentPreview from "../components/document/DocumentPreview";
import DocumentTabs from "../components/document/DocumentTabs";
import EmptyState from "../components/ui/EmptyState";
import {
  getDocument,
  summarizeDocument,
  updateDocument,
  deleteDocument,
} from "../services/documentService";
import { getErrorMessage } from "../services/api";
import { useProjects } from "../hooks/useProjects";

function DocumentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, reloadProjects } = useProjects();
  const [doc, setDoc] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState("");
  const [actionError, setActionError] = useState("");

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

  const handleMove = async (e) => {
    try {
      setActionError("");
      const data = await updateDocument(id, { projectId: e.target.value || null });
      setDoc((prev) => ({ ...prev, project: data.document.project }));
      await reloadProjects();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    const ok = window.confirm(
      `Supprimer "${doc.title}" ? Le résumé et les questions seront aussi supprimés.`
    );
    if (!ok) return;

    try {
      setActionError("");
      await deleteDocument(id);
      await reloadProjects();
      navigate("/documents");
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  if (loading) return <p className="text-sm text-muted">Chargement...</p>;
  if (error || !doc) return <EmptyState message={error || "Document introuvable."} />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link to="/documents" className="flex items-center gap-2 text-sm text-muted">
          <ArrowLeft size={16} />
          Retour aux documents
        </Link>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-muted">
            Projet :
            <select
              value={doc.project || ""}
              onChange={handleMove}
              className="border border-line rounded-xl px-3 py-2 text-sm bg-white outline-none cursor-pointer"
            >
              <option value="">Aucun projet</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={handleDelete}
            title="Supprimer le document"
            className="w-10 h-10 rounded-xl border border-line bg-white flex items-center justify-center text-red-500 cursor-pointer"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {actionError && <p className="text-sm text-red-500 mb-4">{actionError}</p>}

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