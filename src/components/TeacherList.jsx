import { useEffect, useState } from "react";

export default function TeacherList() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/teachers")
      .then((res) => res.json())
      .then((data) => setTeachers(data))
      .catch((err) => console.error("Error fetching teachers:", err));
  }, []);

  return (
    <div className="my-4 p-4 bg-white rounded shadow-sm">
      <h2 className="mb-3">👨‍🏫 Teachers</h2>
      <table className="table table-bordered table-hover">
        <thead className="table-primary">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Experience</th>
            <th>Subject</th>
            <th>Courses</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length > 0 ? (
            teachers.map((t, idx) => (
              <tr key={t.id}>
                <td>{idx + 1}</td>
                <td>{t.name}</td>
                <td>{t.experience}</td>
                <td>{t.subject}</td>
                <td>{t.course.join(", ") || "No courses"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                Loading teachers...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
