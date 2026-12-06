import { createContext, useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getProjects } from "../services/projectService";
import { getStats } from "../services/documentService";

export const ProjectsContext = createContext(null);

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({ count: 0, totalSize: 0 });
  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();

  const reloadProjects = useCallback(async () => {
    try {
      const [projectsData, statsData] = await Promise.all([getProjects(), getStats()]);
      setProjects(projectsData.projects);
      setStats(statsData);
    } catch {
      // Ila l-API ma khdmatch, sidebar katb9a b l-9dim
    } finally {
      setLoading(false);
    }
  }, []);

  // Kay-3awd yjbed l-ma3loumat f kol tanqol bin pages
  useEffect(() => {
    reloadProjects();
  }, [reloadProjects, pathname]);

  return (
    <ProjectsContext.Provider value={{ projects, stats, loading, reloadProjects }}>
      {children}
    </ProjectsContext.Provider>
  );
}