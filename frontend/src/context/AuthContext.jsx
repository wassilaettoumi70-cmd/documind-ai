import { createContext, useState } from "react";

export const AuthContext = createContext(null);

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const saveUser = (data) => {
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  };

  // Fictif: sera remplacé par un appel API au backend
  const login = (email) => {
    const name = email.split("@")[0];
    saveUser({ name, email, initials: getInitials(name), plan: "Plan gratuit" });
  };

  const register = (name, email) => {
    saveUser({ name, email, initials: getInitials(name), plan: "Plan gratuit" });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}