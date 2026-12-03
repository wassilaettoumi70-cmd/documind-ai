import api from "./api";

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post("/documents", formData);
  return data;
}

export async function getDocuments() {
  const { data } = await api.get("/documents");
  return data;
}

export async function getDocument(id) {
  const { data } = await api.get(`/documents/${id}`);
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