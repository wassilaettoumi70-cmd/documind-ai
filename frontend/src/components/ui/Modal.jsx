import { X } from "lucide-react";

function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-8 w-full max-w-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-extrabold">{title}</h2>
          <button onClick={onClose} className="text-muted cursor-pointer">
            <X size={22} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;