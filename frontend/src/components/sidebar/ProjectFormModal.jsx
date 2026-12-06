import { useState } from "react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import { PROJECT_COLOR_BG } from "../../data/projectColors";
import { getErrorMessage } from "../../services/api";

function ProjectFormModal({ title, submitLabel, initial, onSubmit, onClose }) {
  const [name, setName] = useState(initial?.name || "");
  const [color, setColor] = useState(initial?.color || "primary");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Le nom du projet est obligatoire.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await onSubmit(name.trim(), color);
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open onClose={onClose} title={title}>
      <form onSubmit={handleSubmit}>
        <Input
          label="Nom du projet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex : Mémoire de fin d'études"
          maxLength={60}
          autoFocus
        />

        <p className="text-sm font-semibold mb-2">Couleur</p>
        <div className="flex gap-3 mb-6">
          {Object.keys(PROJECT_COLOR_BG).map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => setColor(key)}
              aria-label={key}
              className={`w-8 h-8 rounded-full cursor-pointer ${PROJECT_COLOR_BG[key]} ${
                color === key ? "ring-2 ring-offset-2 ring-ink" : ""
              }`}
            />
          ))}
        </div>

        {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-primary text-white font-bold py-3 rounded-xl cursor-pointer disabled:opacity-60"
        >
          {submitting ? "Enregistrement..." : submitLabel}
        </button>
      </form>
    </Modal>
  );
}

export default ProjectFormModal;