import { useState, useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpen,
  Search,
  X,
  Menu,
  ChevronLeft,
  ChevronRight,
  ChevronRight as BreadcrumbSep,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSearch } from "../hooks/useSearch";

const MotionDiv = motion.div;

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/students", label: "Students", icon: GraduationCap },
  { to: "/teachers", label: "Teachers", icon: Users },
  { to: "/courses", label: "Courses", icon: BookOpen },
];

const ROUTE_META = {
  "/": { title: "Dashboard", breadcrumb: "Overview" },
  "/students": { title: "Students", breadcrumb: "Students Directory" },
  "/teachers": { title: "Teachers", breadcrumb: "Faculty Roster" },
  "/courses": { title: "Courses", breadcrumb: "Course Catalog" },
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { searchQuery, setSearchQuery } = useSearch();

  const meta = ROUTE_META[location.pathname] || {
    title: "Dashboard",
    breadcrumb: "Overview",
  };

  useEffect(() => {
    setMobileOpen(false);
    setSearchQuery("");
  }, [location.pathname, setSearchQuery]);

  return (
    <div className="app-shell">
      {mobileOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${collapsed ? "collapsed" : ""} ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        <div className="sidebar-header">
          {!collapsed && (
            <NavLink to="/" className="brand">
              <div className="brand-logo">
                <GraduationCap size={20} strokeWidth={2.2} />
              </div>
              <div className="brand-text">
                <span className="brand-name">EduManage</span>
                <span className="brand-tag">Academic Portal</span>
              </div>
            </NavLink>
          )}
          <button
            type="button"
            className="collapse-btn"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary Navigation">
          {!collapsed && <div className="nav-section-label">Workspace</div>}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} strokeWidth={2} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="profile-card">
            <div className="avatar">AD</div>
            {!collapsed && (
              <div className="profile-info">
                <span className="profile-name">Admin Portal</span>
                <span className="profile-role">Academic Coordinator</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Wrapper */}
      <div className={`main-wrapper ${collapsed ? "collapsed" : ""}`}>
        {/* Top Navigation Bar */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={19} />
            </button>
            <div className="page-heading-group">
              <div className="breadcrumb" aria-label="Breadcrumb">
                <span>EduManage</span>
                <BreadcrumbSep size={12} className="breadcrumb-sep" />
                <span className="breadcrumb-current">{meta.breadcrumb}</span>
              </div>
              <h1 className="topbar-title">{meta.title}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={15} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder={`Search ${meta.title.toLowerCase()}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="topbar-avatar-btn" title="Academic Coordinator">
              <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>
                AD
              </div>
              <span className="topbar-avatar-name">Admin</span>
            </div>
          </div>
        </header>

        {/* Page Content with smooth transition */}
        <main className="page-content">
          <AnimatePresence mode="wait">
            <MotionDiv
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <Outlet />
            </MotionDiv>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
