import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    if (form.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      setSubmitting(true);
      await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de contacter le serveur.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Créer un compte" subtitle="Commencez à comprendre vos documents.">
      <form onSubmit={handleSubmit}>
        <Input label="Nom complet" name="name" value={form.name} onChange={handleChange} placeholder="Wassila Et-Toumi" />
        <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="vous@exemple.com" />
        <Input label="Mot de passe" name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" />
        <Input label="Confirmer le mot de passe" name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="••••••••" />

        {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-primary text-white font-bold py-3 rounded-xl cursor-pointer disabled:opacity-60"
        >
          {submitting ? "Création..." : "S'inscrire"}
        </button>
      </form>

      <p className="text-sm text-muted text-center mt-6">
        Déjà un compte ?{" "}
        <Link to="/login" className="text-primary font-semibold">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;