import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Zid token f kol requête automatiquement
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Message d'erreur wad7 mn backend
export function getErrorMessage(error) {
  return error.response?.data?.message || "Impossible de contacter le serveur.";
}

export default api;