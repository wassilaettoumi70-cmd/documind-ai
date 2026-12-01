import { useAuth } from "../../hooks/useAuth";

function WelcomeHeader() {
    const { user } = useAuth();
    const firstName = user.name.split(" ")[0];

    const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start justify-between mb-10">
      <div>
        <p className="text-xs font-bold tracking-widest text-muted uppercase mb-3">
          Bonjour {firstName}
        </p>
        <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
          Que voulez-vous comprendre aujourd'hui ?
        </h1>
        <p className="text-muted">
          Ajoutez un document et laissez l'IA vous aider à aller à l'essentiel.
        </p>
      </div>

      <span className="border border-line bg-white rounded-xl px-4 py-2 text-sm text-muted capitalize">
        {today}
      </span>
    </div>
  );
}

export default WelcomeHeader;