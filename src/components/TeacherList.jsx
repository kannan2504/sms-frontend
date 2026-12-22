import { Users, Award } from "lucide-react";

function getInitials(name = "") {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("") || "?"
  );
}

export default function TeacherList({ teachers = [], loading = false }) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Faculty Roster</h3>
          <p className="card-subtitle">
            {teachers.length} {teachers.length === 1 ? "teacher" : "teachers"} shown
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Instructor</th>
              <th>Subject</th>
              <th>Experience</th>
              <th>Assigned Courses</th>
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
                  Loading teachers...
                </td>
              </tr>
            ) : teachers.length === 0 ? (
              <tr>
                <td colSpan="5">
                  <div className="empty-state">
                    <div className="empty-icon">
                      <Users size={22} />
                    </div>
                    <div style={{ fontWeight: 600, color: "var(--text-main)" }}>
                      No teachers found
                    </div>
                    <div style={{ fontSize: 13, marginTop: 4 }}>
                      Add a new teacher or adjust your search query.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              teachers.map((t, idx) => (
                <tr key={t.id}>
                  <td style={{ color: "var(--text-muted)", fontWeight: 500 }}>
                    {idx + 1}
                  </td>
                  <td>
                    <div className="entity-cell">
                      <div
                        className="entity-avatar"
                        style={{ background: "#ecfdf5", color: "#047857" }}
                      >
                        {getInitials(t.name)}
                      </div>
                      <div className="entity-name">{t.name}</div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-primary">
                      <Award size={12} />
                      {t.subject}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-success">
                      {t.experience} {Number(t.experience) === 1 ? "year" : "years"}
                    </span>
                  </td>
                  <td>
                    {Array.isArray(t.course) && t.course.length > 0 ? (
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {t.course.map((c, cIdx) => (
                          <span key={cIdx} className="badge badge-neutral">
                            {c}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="badge badge-neutral">No courses</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
