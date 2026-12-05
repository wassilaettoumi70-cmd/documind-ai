import api from "./api";

export async function getProjects() {
  const { data } = await api.get("/projects");
  return data;
}

export async function createProject(name, color) {
  const { data } = await api.post("/projects", { name, color });
  return data;
}

export async function updateProject(id, payload) {
  const { data } = await api.patch(`/projects/${id}`, payload);
  return data;
}

export async function deleteProject(id) {
  const { data } = await api.delete(`/projects/${id}`);
  return data;
}