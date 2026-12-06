import api from "./api";

export async function uploadDocument(file, projectId) {
  const formData = new FormData();
  if (projectId) formData.append("projectId", projectId);
  formData.append("file", file);
  const { data } = await api.post("/documents", formData);
  return data;
}

export async function getDocuments(projectId) {
  const { data } = await api.get("/documents", {
    params: projectId ? { project: projectId } : {},
  });
  return data;
}

export async function getStats() {
  const { data } = await api.get("/documents/stats");
  return data;
}

export async function getDocument(id) {
  const { data } = await api.get(`/documents/${id}`);
  return data;
}

export async function updateDocument(id, payload) {
  const { data } = await api.patch(`/documents/${id}`, payload);
  return data;
}

export async function deleteDocument(id) {
  const { data } = await api.delete(`/documents/${id}`);
  return data;
}

export async function summarizeDocument(id) {
  const { data } = await api.post(`/documents/${id}/summarize`);
  return data;
}

export async function getMessages(id) {
  const { data } = await api.get(`/documents/${id}/messages`);
  return data;
}

export async function sendMessage(id, question) {
  const { data } = await api.post(`/documents/${id}/messages`, { question });
  return data;
}