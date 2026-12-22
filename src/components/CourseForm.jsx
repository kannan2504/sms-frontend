import { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
import { api } from "../services/api";

export default function CourseForm({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    courseName: "",
    duration: "",
    teacherId: "",
  });
  const [teachers, setTeachers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!isOpen) return;
    setFormData({ courseName: "", duration: "", teacherId: "" });
    setFeedback({ type: "", text: "" });

    api
      .getTeachers()
      .then((data) => setTeachers(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error fetching teachers:", err));
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.teacherId) {
      setFeedback({ type: "warning", text: "Please select an instructor." });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      await api.createCourse(formData.teacherId, {
        courseName: formData.courseName.trim(),
        duration: formData.duration.trim(),
      });

      setFeedback({ type: "success", text: "Course added successfully!" });
      if (onSuccess) onSuccess();
      setTimeout(() => {
        onClose();
      }, 600);
    } catch (err) {
      console.error("Error saving course:", err);
      setFeedback({
        type: "danger",
        text: "Failed to add course. Check backend connection.",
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
          <h3 className="modal-title">Add New Course</h3>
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
              <label className="form-label" htmlFor="course-name">
                Course Name
              </label>
              <input
                id="course-name"
                type="text"
                className="form-control"
                name="courseName"
                placeholder="e.g. Data Structures & Algorithms"
                value={formData.courseName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-duration">
                Duration
              </label>
              <input
                id="course-duration"
                type="text"
                className="form-control"
                name="duration"
                placeholder="e.g. 12 Weeks"
                value={formData.duration}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="course-teacher">
                Assigned Instructor
              </label>
              <select
                id="course-teacher"
                className="form-control"
                name="teacherId"
                value={formData.teacherId}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Teacher --</option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.subject})
                  </option>
                ))}
              </select>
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
              {submitting ? "Saving..." : "Save Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
