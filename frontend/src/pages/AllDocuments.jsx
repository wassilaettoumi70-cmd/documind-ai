import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import DocumentCard from "../components/document/DocumentCard";
import EmptyState from "../components/ui/EmptyState";
import { useDocuments } from "../hooks/useDocuments";

function AllDocuments() {
  const { documents, loading, error } = useDocuments();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const filtered = documents.filter((doc) =>
    doc.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-2">Tous les documents</h1>
      <p className="text-muted mb-6">
        {query
          ? `${filtered.length} résultat(s) pour « ${query} »`
          : `${documents.length} documents au total.`}
      </p>

      <div className="flex items-center gap-3 border border-line rounded-2xl px-5 py-3 bg-white mb-6 max-w-md">
        <Search size={18} className="text-muted" />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Filtrer par nom..."
          className="flex-1 outline-none text-sm"
        />
      </div>

      {loading && <p className="text-sm text-muted">Chargement...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState message="Aucun document trouvé." />
      )}

      <div className="flex flex-col gap-3">
        {filtered.map((doc) => (
          <DocumentCard key={doc.id} document={doc} />
        ))}
      </div>
    </div>
  );
}

export default AllDocuments;