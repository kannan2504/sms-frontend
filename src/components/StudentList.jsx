import { GraduationCap, Pencil, Trash2, Mail } from "lucide-react";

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

export default function StudentList({
  students = [],
  loading = false,
  onEdit,
  onDelete,
}) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Enrolled Students</h3>
          <p className="card-subtitle">
            {students.length} {students.length === 1 ? "student" : "students"} shown
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Age</th>
              <th>Enrolled Courses</th>
              <th style={{ textAlign: "right" }}>Actions</th>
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
                  Loading students...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="5">
                  <div className="empty-state">
                    <div className="empty-icon">
                      <GraduationCap size={22} />
                    </div>
                    <div style={{ fontWeight: 600, color: "var(--text-main)" }}>
                      No students found
                    </div>
                    <div style={{ fontSize: 13, marginTop: 4 }}>
                      Add a new student or adjust your search filter.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((s, idx) => (
                <tr key={s.id}>
                  <td style={{ color: "var(--text-muted)", fontWeight: 500 }}>
                    {idx + 1}
                  </td>
                  <td>
                    <div className="entity-cell">
                      <div className="entity-avatar">{getInitials(s.name)}</div>
                      <div>
                        <div className="entity-name">{s.name}</div>
                        <div
                          className="entity-sub"
                          style={{ display: "flex", alignItems: "center", gap: 4 }}
                        >
                          <Mail size={11} />
                          {s.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{s.age} yrs</span>
                  </td>
                  <td>
                    {Array.isArray(s.courses) && s.courses.length > 0 ? (
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {s.courses.map((course, cIdx) => (
                          <span key={cIdx} className="badge badge-primary">
                            {course}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="badge badge-neutral">Not enrolled</span>
                    )}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      {onEdit && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-icon"
                          onClick={() => onEdit(s)}
                          title="Edit student"
                          aria-label={`Edit ${s.name}`}
                        >
                          <Pencil size={14} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          type="button"
                          className="btn btn-danger-ghost btn-icon"
                          onClick={() => onDelete(s)}
                          title="Delete student"
                          aria-label={`Delete ${s.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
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
