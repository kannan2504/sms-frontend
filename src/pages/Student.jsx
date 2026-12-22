import { useState, useEffect, useCallback, useMemo } from "react";
import { Plus, AlertCircle, RefreshCw } from "lucide-react";
import { api } from "../services/api";
import { useSearch } from "../hooks/useSearch";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";

export default function Student() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const { searchQuery } = useSearch();

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching students:", err);
      setError("Failed to load students from backend.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name?.toLowerCase().includes(q) ||
        s.email?.toLowerCase().includes(q) ||
        (s.courses || []).some((c) => c.toLowerCase().includes(q))
    );
  }, [students, searchQuery]);

  const handleAdd = () => {
    setEditingStudent(null);
    setModalOpen(true);
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete student "${student.name}"?`)) return;
    try {
      await api.deleteStudent(student.id);
      fetchStudents();
    } catch (err) {
      console.error("Error deleting student:", err);
      setError("Failed to delete student.");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Students</h2>
          <p className="page-subtitle">
            Manage student profiles, enrollments, and academic records.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchStudents}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          <button type="button" className="btn btn-primary" onClick={handleAdd}>
            <Plus size={16} />
            Add Student
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <StudentList
        students={filteredStudents}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <StudentForm
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchStudents}
        editingStudent={editingStudent}
      />
    </div>
  );
}