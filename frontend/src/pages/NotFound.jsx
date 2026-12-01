import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-6 text-center">
      <p className="text-7xl font-extrabold text-primary mb-4">404</p>
      <h1 className="text-2xl font-extrabold mb-2">Page introuvable</h1>
      <p className="text-muted mb-8">Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" className="bg-primary text-white font-bold px-6 py-3 rounded-xl">
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default NotFound;