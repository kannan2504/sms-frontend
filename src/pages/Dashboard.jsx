import { useEffect, useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  BookOpen,
  ArrowUpRight,
  RefreshCw,
  AlertCircle,
  Clock,
  Award,
  TrendingUp,
} from "lucide-react";
import { api } from "../services/api";
import { useSearch } from "../hooks/useSearch";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "?";
}

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { searchQuery } = useSearch();

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [studentsData, teachersData, coursesData] = await Promise.all([
        api.getStudents(),
        api.getTeachers(),
        api.getCourses(),
      ]);
      setStudents(Array.isArray(studentsData) ? studentsData : []);
      setTeachers(Array.isArray(teachersData) ? teachersData : []);
      setCourses(Array.isArray(coursesData) ? coursesData : []);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError(
        "Unable to connect to the backend API at http://localhost:8080. Ensure your Spring Boot server is running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Derived analytics from real API data
  const analytics = useMemo(() => {
    const enrolledStudentsCount = students.filter(
      (s) => Array.isArray(s.courses) && s.courses.length > 0
    ).length;

    const avgAge =
      students.length > 0
        ? (
            students.reduce((sum, s) => sum + (Number(s.age) || 0), 0) /
            students.length
          ).toFixed(1)
        : "—";

    const avgExperience =
      teachers.length > 0
        ? (
            teachers.reduce((sum, t) => sum + (Number(t.experience) || 0), 0) /
            teachers.length
          ).toFixed(1)
        : "—";

    const assignedCoursesCount = courses.filter(
      (c) => c.teacherName && c.teacherName !== "Unassigned"
    ).length;

    // Course enrollment counts
    const courseDistribution = courses.map((course) => {
      const count = students.filter(
        (s) =>
          Array.isArray(s.courses) &&
          s.courses.some(
            (cName) =>
              cName.toLowerCase() === (course.courseName || "").toLowerCase()
          )
      ).length;
      return {
        ...course,
        enrolledCount: count,
      };
    });

    const maxEnrolled = Math.max(
      1,
      ...courseDistribution.map((c) => c.enrolledCount)
    );

    // Subject breakdown from teachers
    const subjectMap = new Map();
    teachers.forEach((t) => {
      const subj = t.subject || "General";
      subjectMap.set(subj, (subjectMap.get(subj) || 0) + 1);
    });
    const subjectBreakdown = Array.from(subjectMap.entries()).map(
      ([subject, count]) => ({
        subject,
        count,
        percent:
          teachers.length > 0 ? Math.round((count / teachers.length) * 100) : 0,
      })
    );

    return {
      enrolledStudentsCount,
      enrollmentRate:
        students.length > 0
          ? Math.round((enrolledStudentsCount / students.length) * 100)
          : 0,
      avgAge,
      avgExperience,
      assignedCoursesCount,
      courseDistribution,
      maxEnrolled,
      subjectBreakdown,
    };
  }, [students, teachers, courses]);

  const query = searchQuery.trim().toLowerCase();

  const filteredStudents = useMemo(() => {
    if (!query) return students.slice(0, 5);
    return students
      .filter(
        (s) =>
          s.name?.toLowerCase().includes(query) ||
          s.email?.toLowerCase().includes(query) ||
          (s.courses || []).some((c) => c.toLowerCase().includes(query))
      )
      .slice(0, 5);
  }, [students, query]);

  const filteredCourses = useMemo(() => {
    if (!query) return analytics.courseDistribution.slice(0, 5);
    return analytics.courseDistribution
      .filter(
        (c) =>
          c.courseName?.toLowerCase().includes(query) ||
          c.teacherName?.toLowerCase().includes(query) ||
          c.duration?.toLowerCase().includes(query)
      )
      .slice(0, 5);
  }, [analytics.courseDistribution, query]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Academic Overview</h2>
          <p className="page-subtitle">
            Real-time metrics across students, faculty, and course enrollments.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadData}
            disabled={loading}
          >
            <RefreshCw size={15} className={loading ? "spin" : ""} />
            {loading ? "Refreshing..." : "Refresh Data"}
          </button>
          <Link to="/students" className="btn btn-primary">
            Manage Students
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-warning" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>{error}</div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ height: 32, padding: "0 12px", fontSize: 12.5 }}
            onClick={loadData}
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="card card-hover kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Total Students</div>
              <div className="kpi-value">{loading ? "—" : students.length}</div>
            </div>
            <div
              className="kpi-icon-wrap"
              style={{ background: "#eef2ff", color: "#4f46e5" }}
            >
              <GraduationCap size={22} />
            </div>
          </div>
          <div className="kpi-footer">
            <span>
              {analytics.enrolledStudentsCount} enrolled ({analytics.enrollmentRate}%)
            </span>
            <span className="badge badge-primary">Avg age: {analytics.avgAge}</span>
          </div>
        </div>

        <div className="card card-hover kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Total Teachers</div>
              <div className="kpi-value">{loading ? "—" : teachers.length}</div>
            </div>
            <div
              className="kpi-icon-wrap"
              style={{ background: "#ecfdf5", color: "#10b981" }}
            >
              <Users size={22} />
            </div>
          </div>
          <div className="kpi-footer">
            <span>{analytics.subjectBreakdown.length} active subjects</span>
            <span className="badge badge-success">
              Avg exp: {analytics.avgExperience} yrs
            </span>
          </div>
        </div>

        <div className="card card-hover kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Total Courses</div>
              <div className="kpi-value">{loading ? "—" : courses.length}</div>
            </div>
            <div
              className="kpi-icon-wrap"
              style={{ background: "#fffbeb", color: "#f59e0b" }}
            >
              <BookOpen size={22} />
            </div>
          </div>
          <div className="kpi-footer">
            <span>{analytics.assignedCoursesCount} instructor-assigned</span>
            <span className="badge badge-warning">Active Catalog</span>
          </div>
        </div>
      </div>

      {/* Analytics Row: Course Distribution & Student/Teacher Overview */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Course Distribution</h3>
              <p className="card-subtitle">
                Student enrollment volume across offered courses
              </p>
            </div>
            <Link to="/courses" className="btn btn-secondary" style={{ height: 32, fontSize: 12.5 }}>
              View Catalog
            </Link>
          </div>
          <div className="card-body">
            {analytics.courseDistribution.length === 0 ? (
              <div className="empty-state" style={{ padding: "28px 16px" }}>
                <div className="empty-icon">
                  <BookOpen size={20} />
                </div>
                <div style={{ fontWeight: 600, color: "var(--text-main)" }}>
                  No courses available yet
                </div>
                <div style={{ fontSize: 13, marginTop: 4 }}>
                  Add courses in the Courses section to visualize distribution.
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {analytics.courseDistribution.map((course) => {
                  const pct = Math.round(
                    (course.enrolledCount / analytics.maxEnrolled) * 100
                  );
                  return (
                    <div key={course.id}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 6,
                          fontSize: 13.5,
                        }}
                      >
                        <div style={{ fontWeight: 600, color: "var(--text-main)" }}>
                          {course.courseName}
                          <span
                            style={{
                              fontWeight: 400,
                              color: "var(--text-secondary)",
                              marginLeft: 8,
                              fontSize: 12,
                            }}
                          >
                            • {course.teacherName || "Unassigned"}
                          </span>
                        </div>
                        <span className="badge badge-primary">
                          {course.enrolledCount}{" "}
                          {course.enrolledCount === 1 ? "student" : "students"}
                        </span>
                      </div>
                      <div
                        style={{
                          height: 8,
                          borderRadius: 999,
                          background: "var(--border-subtle)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.max(pct, course.enrolledCount > 0 ? 8 : 0)}%`,
                            height: "100%",
                            borderRadius: 999,
                            background:
                              "linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)",
                            transition: "width 0.4s ease",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Student & Teacher Overview */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Student & Teacher Overview</h3>
              <p className="card-subtitle">
                Enrollment ratio & faculty subject coverage
              </p>
            </div>
            <TrendingUp size={18} color="var(--primary)" />
          </div>
          <div className="card-body">
            {/* Enrollment Ring Summary */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: 16,
                borderRadius: 12,
                background: "var(--bg-app)",
                border: "1px solid var(--border-subtle)",
                marginBottom: 20,
              }}
            >
              <svg width="68" height="68" viewBox="0 0 68 68" style={{ flexShrink: 0 }}>
                <circle
                  cx="34"
                  cy="34"
                  r="27"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="7"
                />
                <circle
                  cx="34"
                  cy="34"
                  r="27"
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${(analytics.enrollmentRate / 100) * 169.6} 169.6`}
                  transform="rotate(-90 34 34)"
                />
                <text
                  x="34"
                  y="38"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {analytics.enrollmentRate}%
                </text>
              </svg>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-main)" }}>
                  Student Enrollment Rate
                </div>
                <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 3 }}>
                  {analytics.enrolledStudentsCount} of {students.length} students
                  enrolled in at least one course.
                </div>
              </div>
            </div>

            {/* Faculty Subject Distribution */}
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: "var(--text-secondary)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 12,
              }}
            >
              Faculty by Subject
            </div>
            {analytics.subjectBreakdown.length === 0 ? (
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                No faculty records loaded yet.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {analytics.subjectBreakdown.map((item) => (
                  <div
                    key={item.subject}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 12px",
                      borderRadius: 10,
                      background: "var(--bg-app)",
                      fontSize: 13,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Award size={15} color="var(--primary)" />
                      <span style={{ fontWeight: 600 }}>{item.subject}</span>
                    </div>
                    <span className="badge badge-neutral">
                      {item.count} {item.count === 1 ? "teacher" : "teachers"} ({item.percent}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Overview Tables */}
      <div className="dashboard-bottom-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Recent Students</h3>
              <p className="card-subtitle">Latest student records from API</p>
            </div>
            <Link to="/students" className="btn btn-secondary" style={{ height: 32, fontSize: 12.5 }}>
              All Students
            </Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Age</th>
                  <th>Courses</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ textAlign: "center", color: "var(--text-secondary)", padding: 28 }}>
                      {loading ? "Loading students..." : "No matching students found."}
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="entity-cell">
                          <div className="entity-avatar">{getInitials(s.name)}</div>
                          <div>
                            <div className="entity-name">{s.name}</div>
                            <div className="entity-sub">{s.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>{s.age}</td>
                      <td>
                        {Array.isArray(s.courses) && s.courses.length > 0 ? (
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {s.courses.map((c, idx) => (
                              <span key={idx} className="badge badge-primary">
                                {c}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="badge badge-neutral">Not enrolled</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Course & Faculty Snapshot</h3>
              <p className="card-subtitle">Active courses with assigned instructors</p>
            </div>
            <Link to="/teachers" className="btn btn-secondary" style={{ height: 32, fontSize: 12.5 }}>
              Faculty Roster
            </Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Duration</th>
                  <th>Instructor</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ textAlign: "center", color: "var(--text-secondary)", padding: 28 }}>
                      {loading ? "Loading courses..." : "No matching courses found."}
                    </td>
                  </tr>
                ) : (
                  filteredCourses.map((course) => (
                    <tr key={course.id}>
                      <td style={{ fontWeight: 600 }}>{course.courseName}</td>
                      <td>
                        <span className="badge badge-neutral">
                          <Clock size={12} />
                          {course.duration}
                        </span>
                      </td>
                      <td>{course.teacherName || "Unassigned"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
