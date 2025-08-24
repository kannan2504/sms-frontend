import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
  });

  useEffect(() => {
    // Fetch students count
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => setStats((prev) => ({ ...prev, students: data.length })))
      .catch((err) => console.error("Error fetching students:", err));

    // Fetch teachers count
    fetch("http://localhost:8080/api/teachers")
      .then((res) => res.json())
      .then((data) => setStats((prev) => ({ ...prev, teachers: data.length })))
      .catch((err) => console.error("Error fetching teachers:", err));

    // Fetch courses count
    fetch("http://localhost:8080/api/courses")
      .then((res) => res.json())
      .then((data) => setStats((prev) => ({ ...prev, courses: data.length })))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  return (
    <div className="my-4 p-4 bg-light rounded shadow-sm">
      <h2 className="mb-3">📊 Dashboard</h2>
      <p>Welcome to the Student Management System.</p>

      <div className="row text-center">
        <div className="col-md-4">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Students</h5>
              <p className="card-text fs-4">{stats.students}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Teachers</h5>
              <p className="card-text fs-4">{stats.teachers}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <h5 className="card-title">Courses Offered</h5>
              <p className="card-text fs-4">{stats.courses}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
