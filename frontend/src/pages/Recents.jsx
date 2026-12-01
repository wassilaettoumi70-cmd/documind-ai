import DocumentCard from "../components/document/DocumentCard";
import { documents } from "../data/mockData";

function Recents() {
  const recent = [...documents]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-2">Récents</h1>
      <p className="text-muted mb-8">Les derniers documents que vous avez ajoutés.</p>

      <div className="flex flex-col gap-3">
        {recent.map((doc) => (
          <DocumentCard key={doc.id} document={doc} />
        ))}
      </div>
    </div>
  );
}

export default Recents;