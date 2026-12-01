import { FolderOpen } from "lucide-react";

function EmptyState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-muted">
      <FolderOpen size={40} className="mb-4" />
      <p className="text-sm">{message}</p>
    </div>
  );
}

export default EmptyState;