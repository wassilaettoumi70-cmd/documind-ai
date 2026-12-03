import DocumentCard from "../components/document/DocumentCard";
import EmptyState from "../components/ui/EmptyState";
import { useDocuments } from "../hooks/useDocuments";

function Recents() {
  const { documents, loading, error } = useDocuments();
  const recent = documents.slice(0, 5);

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-2">Récents</h1>
      <p className="text-muted mb-8">Les derniers documents que vous avez ajoutés.</p>

      {loading && <p className="text-sm text-muted">Chargement...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && recent.length === 0 && (
        <EmptyState message="Aucun document pour le moment." />
      )}

      <div className="flex flex-col gap-3">
        {recent.map((doc) => (
          <DocumentCard key={doc.id} document={doc} />
        ))}
      </div>
    </div>
  );
}

export default Recents;