import { useParams } from "react-router-dom";
import DocumentCard from "../components/document/DocumentCard";
import EmptyState from "../components/ui/EmptyState";
import { documents, projects } from "../data/mockData";

function ProjectPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <EmptyState message="Projet introuvable." />;

  const projectDocs = documents.filter((d) => d.projectId === project.id);

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-2">{project.name}</h1>
      <p className="text-muted mb-8">{projectDocs.length} documents dans ce projet.</p>

      {projectDocs.length === 0 ? (
        <EmptyState message="Ce projet ne contient aucun document." />
      ) : (
        <div className="flex flex-col gap-3">
          {projectDocs.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectPage;