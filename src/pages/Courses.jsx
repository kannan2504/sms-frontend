import { useState, useEffect, useCallback, useMemo } from "react";
import { Plus, AlertCircle, RefreshCw } from "lucide-react";
import { api } from "../services/api";
import { useSearch } from "../hooks/useSearch";
import CourseList from "../components/CourseList";
import CourseForm from "../components/CourseForm";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const { searchQuery } = useSearch();

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [coursesData, studentsData] = await Promise.all([
        api.getCourses(),
        api.getStudents().catch(() => []),
      ]);
      setCourses(Array.isArray(coursesData) ? coursesData : []);
      setStudents(Array.isArray(studentsData) ? studentsData : []);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError("Failed to load courses from backend.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.courseName?.toLowerCase().includes(q) ||
        c.duration?.toLowerCase().includes(q) ||
        c.teacherName?.toLowerCase().includes(q)
    );
  }, [courses, searchQuery]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Courses</h2>
          <p className="page-subtitle">
            Manage curriculum offerings, course durations, and instructor assignments.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchCourses}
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
            Add Course
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <CourseList
        courses={filteredCourses}
        students={students}
        loading={loading}
      />

      <CourseForm
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchCourses}
      />
    </div>
  );
}