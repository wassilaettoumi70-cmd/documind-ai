import { useContext } from "react";
import { ProjectsContext } from "../context/ProjectsContext";

export function useProjects() {
  return useContext(ProjectsContext);
}