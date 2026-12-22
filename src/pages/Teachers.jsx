import { useState, useEffect, useCallback, useMemo } from "react";
import { Plus, AlertCircle, RefreshCw } from "lucide-react";
import { api } from "../services/api";
import { useSearch } from "../hooks/useSearch";
import TeacherList from "../components/TeacherList";
import TeacherForm from "../components/TeacherForm";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const { searchQuery } = useSearch();

  const fetchTeachers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.getTeachers();
      setTeachers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching teachers:", err);
      setError("Failed to load teachers from backend.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const filteredTeachers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return teachers;
    return teachers.filter(
      (t) =>
        t.name?.toLowerCase().includes(q) ||
        t.subject?.toLowerCase().includes(q) ||
        (t.course || []).some((c) => c.toLowerCase().includes(q))
    );
  }, [teachers, searchQuery]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Teachers</h2>
          <p className="page-subtitle">
            View faculty members, subject specializations, and course assignments.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchTeachers}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setModalOpen(true)}
          >
            <Plus size={16} />
            Add Teacher
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <TeacherList teachers={filteredTeachers} loading={loading} />

      <TeacherForm
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchTeachers}
      />
    </div>
  );
}