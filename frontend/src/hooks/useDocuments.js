import { useCallback, useEffect, useState } from "react";
import { getDocuments } from "../services/documentService";
import { getErrorMessage } from "../services/api";

export function useDocuments(projectId) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getDocuments(projectId);
      setDocuments(data.documents);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    load();
  }, [load]);

  return { documents, loading, error, reload: load };
}