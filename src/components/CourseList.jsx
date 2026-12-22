import { BookOpen, Clock, UserCheck, Users } from "lucide-react";

export default function CourseList({
  courses = [],
  students = [],
  loading = false,
}) {
  const getEnrolledCount = (courseName) =>
    students.filter(
      (s) =>
        Array.isArray(s.courses) &&
        s.courses.some(
          (c) => c.toLowerCase() === (courseName || "").toLowerCase()
        )
    ).length;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Course Catalog</h3>
          <p className="card-subtitle">
            {courses.length} {courses.length === 1 ? "course" : "courses"} offered
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Course Name</th>
              <th>Duration</th>
              <th>Instructor</th>
              <th>Enrolled Students</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                    padding: 40,
                    color: "var(--text-secondary)",
                  }}
                >
                  Loading courses...
                </td>
              </tr>
            ) : courses.length === 0 ? (
              <tr>
                <td colSpan="5">
                  <div className="empty-state">
                    <div className="empty-icon">
                      <BookOpen size={22} />
                    </div>
                    <div style={{ fontWeight: 600, color: "var(--text-main)" }}>
                      No courses found
                    </div>
                    <div style={{ fontSize: 13, marginTop: 4 }}>
                      Add a new course or adjust your search query.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              courses.map((course, idx) => {
                const count = getEnrolledCount(course.courseName);
                return (
                  <tr key={course.id}>
                    <td style={{ color: "var(--text-muted)", fontWeight: 500 }}>
                      {idx + 1}
                    </td>
                    <td>
                      <div className="entity-cell">
                        <div
                          className="entity-avatar"
                          style={{ background: "#fffbeb", color: "#b45309" }}
                        >
                          <BookOpen size={16} />
                        </div>
                        <div className="entity-name">{course.courseName}</div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-neutral">
                        <Clock size={12} />
                        {course.duration}
                      </span>
                    </td>
                    <td>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          color: course.teacherName
                            ? "var(--text-main)"
                            : "var(--text-muted)",
                          fontWeight: course.teacherName ? 500 : 400,
                        }}
                      >
                        <UserCheck size={14} color="var(--primary)" />
                        {course.teacherName || "Unassigned"}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-primary">
                        <Users size={12} />
                        {count} {count === 1 ? "student" : "students"}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
