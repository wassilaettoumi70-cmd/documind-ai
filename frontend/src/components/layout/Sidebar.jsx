import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BookOpen, Plus, Home, Clock, Archive, Folder, LogOut } from "lucide-react";
import { projects, storage } from "../../data/mockData";
import { useAuth } from "../../hooks/useAuth";
import Modal from "../ui/Modal";
import UploadZone from "../dashboard/UploadZone";

const navItems = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/recents", label: "Récents", icon: Clock },
  { to: "/documents", label: "Tous les documents", icon: Archive },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const [showUpload, setShowUpload] = useState(false);
  const percent = (storage.used / storage.total) * 100;

  return (
    <aside className="w-80 shrink-0 bg-white border-r border-line flex flex-col p-6 h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
          <BookOpen className="text-white" size={22} />
        </div>
        <span className="text-2xl font-extrabold">DocuMind</span>
      </div>

      {/* Nouveau document */}
      <button
        onClick={() => setShowUpload(true)}
        className="flex items-center justify-center gap-2 bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 mb-6 cursor-pointer"
      >
        <Plus size={20} />
        Nouveau document
      </button>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 pb-6 border-b border-line">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold ${
                isActive ? "bg-primary-light text-primary" : "text-muted"
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Projets */}
      <div className="flex-1 pt-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-xs font-bold tracking-widest text-muted">PROJETS</span>
          <Plus size={16} className="text-muted" />
        </div>
        {projects.map((p) => (
          <NavLink
            key={p.id}
            to={`/projects/${p.id}`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                isActive ? "bg-primary-light text-ink" : "text-muted hover:bg-surface"
              }`
            }
          >
            <Folder size={18} className={p.color} />
            <span className="flex-1">{p.name}</span>
            <span className="text-xs">{p.count}</span>
          </NavLink>
        ))}
      </div>

      {/* Stockage */}
      <div className="py-4">
        <div className="flex justify-between text-xs text-muted mb-2">
          <span>Stockage</span>
          <span>{storage.used} / {storage.total} Go</span>
        </div>
        <div className="h-1.5 bg-line rounded-full">
          <div className="h-full bg-primary rounded-full" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {/* User */}
      <div className="flex items-center gap-3 pt-4 border-t border-line">
        <div className="w-11 h-11 rounded-full bg-ink text-white font-bold flex items-center justify-center">
          {user.initials}
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm">{user.name}</p>
          <p className="text-xs text-muted">{user.plan}</p>
        </div>
        <button onClick={logout} title="Se déconnecter" className="text-muted cursor-pointer">
          <LogOut size={18} />
        </button>
      </div>

      {/* Fenêtre "Nouveau document" */}
      <Modal open={showUpload} onClose={() => setShowUpload(false)} title="Nouveau document">
        <UploadZone  onSuccess={() => setShowUpload(false)} />
      </Modal>
    </aside>
  );
}

export default Sidebar;