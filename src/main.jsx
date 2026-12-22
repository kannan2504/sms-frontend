import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import { SearchProvider } from "./context/SearchContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Student from "./pages/Student";
import Teachers from "./pages/Teachers";
import Courses from "./pages/Courses";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "students", element: <Student /> },
      { path: "teachers", element: <Teachers /> },
      { path: "courses", element: <Courses /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SearchProvider>
      <RouterProvider router={router} />
    </SearchProvider>
  </StrictMode>
);
