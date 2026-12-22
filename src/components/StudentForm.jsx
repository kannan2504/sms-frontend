import { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
import { api } from "../services/api";

export default function StudentForm({
  isOpen,
  onClose,
  onSuccess,
  editingStudent = null,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [courses, setCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!isOpen) return;
    api
      .getCourses()
      .then((data) => setCourses(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error fetching courses:", err));
  }, [isOpen]);

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name || "");
      setEmail(editingStudent.email || "");
      setAge(editingStudent.age ? String(editingStudent.age) : "");
      setSelectedCourses([]);
    } else {
      setName("");
      setEmail("");
      setAge("");
      setSelectedCourses([]);
    }
    setFeedback({ type: "", text: "" });
  }, [editingStudent, isOpen]);

  if (!isOpen) return null;

  const toggleCourse = (courseId) => {
    const idStr = String(courseId);
    setSelectedCourses((prev) =>
      prev.includes(idStr) ? prev.filter((id) => id !== idStr) : [...prev, idStr]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      let savedStudent;
      if (editingStudent) {
        savedStudent = await api.updateStudent(editingStudent.id, {
          name: name.trim(),
          email: email.trim(),
          age: parseInt(age, 10),
        });
      } else {
        savedStudent = await api.createStudent({
          name: name.trim(),
          email: email.trim(),
          age: parseInt(age, 10),
        });
      }

      // Enroll in newly selected courses
      for (const courseId of selectedCourses) {
        await api.enrollStudent(savedStudent.id, courseId);
      }

      setFeedback({
        type: "success",
        text: editingStudent
          ? "Student updated successfully!"
          : "Student added and enrolled successfully!",
      });

      if (onSuccess) onSuccess();
      setTimeout(() => {
        onClose();
      }, 600);
    } catch (err) {
      console.error(err);
      setFeedback({
        type: "danger",
        text: editingStudent
          ? "Failed to update student."
          : "Failed to add student. Check backend connection.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 className="modal-title">
            {editingStudent ? "Edit Student" : "Add New Student"}
          </h3>
          <button
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {feedback.text && (
              <div className={`alert alert-${feedback.type}`}>
                {feedback.type === "success" ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <AlertCircle size={16} />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="student-name">
                Full Name
              </label>
              <input
                id="student-name"
                type="text"
                className="form-control"
                placeholder="e.g. Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="student-email">
                Email Address
              </label>
              <input
                id="student-email"
                type="email"
                className="form-control"
                placeholder="e.g. aarav@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="student-age">
                Age
              </label>
              <input
                id="student-age"
                type="number"
                min="10"
                max="100"
                className="form-control"
                placeholder="e.g. 20"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">
                {editingStudent ? "Enroll in Additional Courses" : "Enroll in Courses"}
              </label>
              {courses.length === 0 ? (
                <div className="form-hint">No courses available to assign.</div>
              ) : (
                <div className="course-checklist">
                  {courses.map((c) => {
                    const checked = selectedCourses.includes(String(c.id));
                    return (
                      <label key={c.id} className="course-check-item">
                        <span className="course-check-left">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCourse(c.id)}
                          />
                          <span style={{ fontWeight: 500 }}>{c.courseName}</span>
                        </span>
                        <span className="badge badge-neutral">{c.duration}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? "Saving..."
                : editingStudent
                ? "Update Student"
                : "Save Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
