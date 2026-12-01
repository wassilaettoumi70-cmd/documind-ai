import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    login(email);
    navigate("/");
  };

  return (
    <AuthLayout title="Connexion" subtitle="Content de vous revoir !">
      <form onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@exemple.com"
        />
        <Input
          label="Mot de passe"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

        <button
          type="submit"
          className="w-full bg-primary text-white font-bold py-3 rounded-xl cursor-pointer"
        >
          Se connecter
        </button>
      </form>

      <p className="text-sm text-muted text-center mt-6">
        Pas encore de compte ?{" "}
        <Link to="/register" className="text-primary font-semibold">
          S'inscrire
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;