import { useState, useEffect } from "react";

export default function CourseForm() {
  const [formData, setFormData] = useState({
    courseName: "",
    duration: "",
    teacherId: "", // select teacher
  });

  const [teachers, setTeachers] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Fetch all teachers for dropdown
    fetch("http://localhost:8080/api/teachers")
      .then((res) => res.json())
      .then((data) => setTeachers(data))
      .catch((err) => console.error("Error fetching teachers:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.teacherId) {
      alert("Please select a teacher!");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/courses/add/${formData.teacherId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            courseName: formData.courseName,
            duration: formData.duration,
          }),
        }
      );

      if (response.ok) {
        setMessage("✅ Course added successfully!");
        setFormData({ courseName: "", duration: "", teacherId: "" });
      } else {
        setMessage("❌ Failed to add course.");
      }
    } catch (err) {
      console.error("Error saving course:", err);
      setMessage("⚠️ Error occurred while saving course.");
    }
  };

  return (
    <div className="my-4 p-4 bg-white rounded shadow-sm">
      <h2 className="mb-3">➕ Add Course</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Course Name</label>
          <input
            type="text"
            className="form-control"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Duration</label>
          <input
            type="text"
            className="form-control"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teacher</label>
          <select
            className="form-select"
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

        <button type="submit" className="btn btn-success">
          Save Course
        </button>
      </form>
    </div>
  );
}
