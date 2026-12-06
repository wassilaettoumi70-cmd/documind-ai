import WelcomeHeader from "../components/dashboard/WelcomeHeader";
import UploadZone from "../components/dashboard/UploadZone";
import DocumentCard from "../components/document/DocumentCard";
import EmptyState from "../components/ui/EmptyState";
import { useDocuments } from "../hooks/useDocuments";

function Home() {
  const { documents, loading, error } = useDocuments();
  const latest = documents.slice(0, 3);

  return (
    <div>
      <WelcomeHeader />
      <UploadZone />

      <h2 className="text-xl font-extrabold mb-4">Documents récents</h2>

      {loading && <p className="text-sm text-muted">Chargement...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && latest.length === 0 && (
        <EmptyState message="Aucun document pour le moment. Déposez votre premier PDF ci-dessus." />
      )}

      <div className="flex flex-col gap-3">
        {latest.map((doc) => (
          <DocumentCard key={doc.id} document={doc} />
        ))}
      </div>
    </div>
  );
}

export default Home;