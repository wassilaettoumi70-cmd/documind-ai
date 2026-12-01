import { BookOpen } from "lucide-react";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
            <BookOpen className="text-white" size={22} />
          </div>
          <span className="text-2xl font-extrabold">DocuMind</span>
        </div>

        <div className="bg-white border border-line rounded-3xl p-8">
          <h1 className="text-2xl font-extrabold mb-2">{title}</h1>
          <p className="text-sm text-muted mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;