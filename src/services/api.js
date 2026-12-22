const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8082/api"
).replace(/\/+$/, "");

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}

export const api = {
  // Students
  getStudents: () => request("/students"),
  getStudentById: (id) => request(`/students/${id}`),
  createStudent: (data) =>
    request("/students", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStudent: (id, data) =>
    request(`/students/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteStudent: (id) =>
    request(`/students/${id}`, {
      method: "DELETE",
    }),
  enrollStudent: (studentId, courseId) =>
    request(`/students/${studentId}/enroll/${courseId}`, {
      method: "POST",
    }),

  // Teachers
  getTeachers: () => request("/teachers"),
  getTeacherById: (id) => request(`/teachers/${id}`),
  createTeacher: (data) =>
    request("/teachers", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Courses
  getCourses: () => request("/courses"),
  getCourseById: (id) => request(`/courses/${id}`),
  createCourse: (teacherId, data) =>
    request(`/courses/add/${teacherId}`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
