import { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
import { api } from "../services/api";

export default function TeacherForm({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    experience: "",
    subject: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  useEffect(() => {
    if (isOpen) {
      setFormData({ name: "", experience: "", subject: "" });
      setFeedback({ type: "", text: "" });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      await api.createTeacher({
        name: formData.name.trim(),
        experience: parseInt(formData.experience, 10),
        subject: formData.subject.trim(),
      });

      setFeedback({ type: "success", text: "Teacher added successfully!" });
      if (onSuccess) onSuccess();
      setTimeout(() => {
        onClose();
      }, 600);
    } catch (err) {
      console.error("Error saving teacher:", err);
      setFeedback({
        type: "danger",
        text: "Failed to add teacher. Check backend connection.",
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
          <h3 className="modal-title">Add New Teacher</h3>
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
              <label className="form-label" htmlFor="teacher-name">
                Full Name
              </label>
              <input
                id="teacher-name"
                type="text"
                className="form-control"
                name="name"
                placeholder="e.g. Dr. Priya Nair"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="teacher-subject">
                Primary Subject
              </label>
              <input
                id="teacher-subject"
                type="text"
                className="form-control"
                name="subject"
                placeholder="e.g. Computer Science"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="teacher-experience">
                Experience (Years)
              </label>
              <input
                id="teacher-experience"
                type="number"
                min="0"
                max="60"
                className="form-control"
                name="experience"
                placeholder="e.g. 8"
                value={formData.experience}
                onChange={handleChange}
                required
              />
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
              {submitting ? "Saving..." : "Save Teacher"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
