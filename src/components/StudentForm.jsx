import { useState, useEffect } from "react";

export default function StudentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [courses, setCourses] = useState([]); // all courses
  const [selectedCourses, setSelectedCourses] = useState([]); // selected course IDs
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Step 1: Save student
      const studentResponse = await fetch("http://localhost:8080/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, age: parseInt(age) }),
      });
      const savedStudent = await studentResponse.json();

      // Step 2: Enroll in selected courses
      for (const courseId of selectedCourses) {
        await fetch(
          `http://localhost:8080/api/students/${savedStudent.id}/enroll/${courseId}`,
          { method: "POST" }
        );
      }

      setMessage("✅ Student added and enrolled successfully!");
      setName("");
      setEmail("");
      setAge("");
      setSelectedCourses([]);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add student.");
    }
  };

  return (
    <div className="my-4 p-4 bg-white rounded shadow-sm">
      <h2 className="mb-3">➕ Add Student</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Courses</label>
          <select
            multiple
            className="form-control"
            value={selectedCourses}
            onChange={(e) =>
              setSelectedCourses(
                Array.from(e.target.selectedOptions, (opt) => opt.value)
              )
            }
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.courseName} ({c.duration})
              </option>
            ))}
          </select>
          <small className="text-muted">
            Hold Ctrl (Windows) or Cmd (Mac) to select multiple.
          </small>
        </div>

        <button type="submit" className="btn btn-success">
          Save Student
        </button>
      </form>
    </div>
  );
}
