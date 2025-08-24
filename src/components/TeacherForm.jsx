import { useState } from "react";

export default function TeacherForm() {
  const [formData, setFormData] = useState({
    name: "",
    experience: "",
    subject: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/teachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          experience: parseInt(formData.experience),
          subject: formData.subject,
        }),
      });

      if (response.ok) {
        setMessage("✅ Teacher added successfully!");
        setFormData({ name: "", experience: "", subject: "" });
      } else {
        setMessage("❌ Failed to add teacher.");
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("⚠️ Error occurred while saving teacher.");
    }
  };

  return (
    <div className="my-4 p-4 bg-white rounded shadow-sm">
      <h2 className="mb-3">➕ Add Teacher</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Experience (Years)</label>
          <input
            type="number"
            className="form-control"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Subject</label>
          <input
            type="text"
            className="form-control"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">
          Save Teacher
        </button>
      </form>
    </div>
  );
}
