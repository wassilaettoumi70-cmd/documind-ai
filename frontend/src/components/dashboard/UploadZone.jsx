import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import { uploadDocument } from "../../services/documentService";
import { getErrorMessage } from "../../services/api";

function UploadZone({ onSuccess, projectId }) {
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file) => {
    if (!file || uploading) return;
    setError("");

    if (file.type !== "application/pdf") {
      setError("Seuls les fichiers PDF sont acceptés.");
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      setError("Le fichier dépasse 100 Mo.");
      return;
    }

    try {
      setUploading(true);
      const data = await uploadDocument(file, projectId);
      if (onSuccess) await onSuccess();
      navigate(`/documents/${data.document.id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="mb-8">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex items-center justify-between border-2 border-dashed rounded-3xl px-8 py-7 transition ${
          isDragging ? "border-primary bg-primary-light" : "border-line bg-white"
        }`}
      >
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center">
            <Upload
              className={`text-primary ${uploading ? "animate-pulse" : ""}`}
              size={24}
            />
          </div>
          <div>
            <p className="font-bold text-lg">
              {uploading ? "Envoi et analyse en cours..." : "Déposez votre PDF ici"}
            </p>
            <p className="text-sm text-muted">
              ou{" "}
              <button
                onClick={() => inputRef.current.click()}
                disabled={uploading}
                className="text-primary font-semibold cursor-pointer"
              >
                parcourez vos fichiers
              </button>
            </p>
          </div>
        </div>

        <span className="text-xs text-muted">PDF jusqu'à 100 Mo</span>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="text-sm text-red-500 mt-3">{error}</p>}
    </div>
  );
}

export default UploadZone;