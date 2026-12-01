import { useRef, useState } from "react";
import { Upload } from "lucide-react";

function UploadZone() {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      alert("Seuls les fichiers PDF sont acceptés.");
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      alert("Le fichier dépasse 100 Mo.");
      return;
    }
    console.log("Fichier choisi :", file.name);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex items-center justify-between border-2 border-dashed rounded-3xl px-8 py-7 mb-8 transition ${
        isDragging ? "border-primary bg-primary-light" : "border-line bg-white"
      }`}
    >
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center">
          <Upload className="text-primary" size={24} />
        </div>
        <div>
          <p className="font-bold text-lg">Déposez votre PDF ici</p>
          <p className="text-sm text-muted">
            ou{" "}
            <button
              onClick={() => inputRef.current.click()}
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
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  );
}

export default UploadZone;