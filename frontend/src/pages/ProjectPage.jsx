import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import DocumentCard from "../components/document/DocumentCard";
import EmptyState from "../components/ui/EmptyState";
import UploadZone from "../components/dashboard/UploadZone";
import ProjectFormModal from "../components/sidebar/ProjectFormModal";
import { useDocuments } from "../hooks/useDocuments";
import { useProjects } from "../hooks/useProjects";
import { updateProject, deleteProject } from "../services/projectService";
import { getErrorMessage } from "../services/api";

function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, loading: projectsLoading, reloadProjects } = useProjects();
  const { documents, loading, error } = useDocuments(id);
  const [editing, setEditing] = useState(false);
  const [actionError, setActionError] = useState("");

  const project = projects.find((p) => p.id === id);

  if (projectsLoading) return <p className="text-sm text-muted">Chargement...</p>;
  if (!project) return <EmptyState message="Projet introuvable." />;

  const handleRename = async (name, color) => {
    await updateProject(id, { name, color });
    await reloadProjects();
  };

  const handleDelete = async () => {
    const ok = window.confirm(
      `Supprimer le projet "${project.name}" ? Les documents seront conservés, sans projet.`
    );
    if (!ok) return;

    try {
      await deleteProject(id);
      await reloadProjects();
      navigate("/");
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-2">
        <h1 className="text-3xl font-extrabold break-words">{project.name}</h1>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setEditing(true)}
            title="Modifier"
            className="w-10 h-10 rounded-xl border border-line bg-white flex items-center justify-center text-muted cursor-pointer"
          >
            <Pencil size={18} />
          </button>
          <button
            onClick={handleDelete}
            title="Supprimer"
            className="w-10 h-10 rounded-xl border border-line bg-white flex items-center justify-center text-red-500 cursor-pointer"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <p className="text-muted mb-8">{project.count} documents dans ce projet.</p>

      {actionError && <p className="text-sm text-red-500 mb-4">{actionError}</p>}

      <UploadZone projectId={id} onSuccess={reloadProjects} />

      {loading && <p className="text-sm text-muted">Chargement...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && documents.length === 0 && (
        <EmptyState message="Ce projet ne contient aucun document." />
      )}

      <div className="flex flex-col gap-3">
        {documents.map((doc) => (
          <DocumentCard key={doc.id} document={doc} />
        ))}
      </div>

      {editing && (
        <ProjectFormModal
          title="Modifier le projet"
          submitLabel="Enregistrer"
          initial={{ name: project.name, color: project.color }}
          onSubmit={handleRename}
          onClose={() => setEditing(false)}
        />
      )}
    </div>
  );
}

export default ProjectPage;