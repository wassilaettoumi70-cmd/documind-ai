import { createContext, useCallback, useEffect, useState } from "react";
import { getProjects } from "../services/projectService";

export const ProjectsContext = createContext(null);

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const reloadProjects = useCallback(async () => {
    try {
      const data = await getProjects();
      setProjects(data.projects);
    } catch {
      // Ila l-API ma khdmatch, sidebar katb9a khawya
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reloadProjects();
  }, [reloadProjects]);

  return (
    <ProjectsContext.Provider value={{ projects, loading, reloadProjects }}>
      {children}
    </ProjectsContext.Provider>
  );
}