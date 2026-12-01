import "../styles/landing.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBook,
  FaCalendarAlt,
  FaClipboardCheck,
  FaFileCsv,
  FaTasks,
  FaUsers,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

function getDashboardPath(roleName) {
  if (roleName === "teacher") return "/teacher/dashboard";
  if (roleName === "director") return "/director/dashboard";
  if (roleName === "admin") return "/admin/dashboard";
  return "/dashboard";
}

const ROLE_DEMOS = {
  student: {
    label: "Student",
    route: "/subjects",
    userInitials: "AM",
    userName: "Andrea Morales",
    userRole: "Student · Sem 4",
    nav: [
      { label: "Current Period", icon: <FaCalendarAlt /> },
      { label: "My Subjects", icon: <FaBook />, current: true },
      { label: "Homework", icon: <FaTasks /> },
    ],
    title: "My Subjects",
    subtitle: "Enrolled courses, current grades, and direct access to units, tasks, and attendance.",
    pill: "Export Grades CSV",
    columns: ["Subject", "Grade", "Status"],
    rows: [
      {
        col1: "Database Systems",
        sub: "Units, assignments & attendance inside",
        col2: "96",
        status: "Graded",
        tone: "green",
      },
      {
        col1: "Software Engineering",
        sub: "Units, assignments & attendance inside",
        col2: "90",
        status: "Graded",
        tone: "green",
      },
      {
        col1: "Operating Systems",
        sub: "Units, assignments & attendance inside",
        col2: "—",
        status: "In Progress",
        tone: "blue",
      },
    ],
  },
  teacher: {
    label: "Teacher",
    route: "/teacher/subjects/:id/attendance",
    userInitials: "DR",
    userName: "Prof. Daniel Ruiz",
    userRole: "Teacher",
    nav: [
      { label: "Current Period", icon: <FaCalendarAlt /> },
      { label: "My Subjects", icon: <FaBook />, current: true },
      { label: "Homework", icon: <FaTasks /> },
    ],
    title: "Database Systems — Attendance",
    subtitle: "Record daily Present, Late, or Absent status and track attendance rates.",
    pill: "Export CSV",
    columns: ["Student", "Rate", "Session"],
    rows: [
      {
        col1: "Andrea Morales",
        sub: "19 / 20 sessions",
        col2: "95%",
        status: "Present",
        tone: "green",
      },
      {
        col1: "Carlos Mendoza",
        sub: "18 / 20 sessions",
        col2: "90%",
        status: "Late",
        tone: "amber",
      },
      {
        col1: "Sofia Navarro",
        sub: "17 / 20 sessions",
        col2: "85%",
        status: "Present",
        tone: "green",
      },
    ],
  },
  director: {
    label: "Director",
    route: "/director/students/semester/4",
    userInitials: "EL",
    userName: "Elena Torres",
    userRole: "Director",
    nav: [
      { label: "Dashboard", icon: <FaCalendarAlt /> },
      { label: "Students", icon: <FaUsers />, current: true },
      { label: "Teachers", icon: <FaClipboardCheck /> },
      { label: "Subjects", icon: <FaBook /> },
    ],
    title: "Semester 4 — Students",
    subtitle: "Browse students by semester, inspect their subjects, and export semester CSV reports.",
    pill: "Export Report CSV",
    columns: ["Student", "Email", "Semester"],
    rows: [
      {
        col1: "Andrea Morales",
        sub: "Computer Science",
        col2: "andrea@edux.edu",
        status: "Sem 4",
        tone: "blue",
      },
      {
        col1: "Carlos Mendoza",
        sub: "Computer Science",
        col2: "carlos@edux.edu",
        status: "Sem 4",
        tone: "blue",
      },
      {
        col1: "Sofia Navarro",
        sub: "Computer Science",
        col2: "sofia@edux.edu",
        status: "Sem 4",
        tone: "blue",
      },
    ],
  },
  admin: {
    label: "Admin",
    route: "/admin/majors/:id/schedules",
    userInitials: "AD",
    userName: "System Admin",
    userRole: "Administrator",
    nav: [
      { label: "Dashboard", icon: <FaCalendarAlt /> },
      { label: "Users", icon: <FaUsers /> },
      { label: "Majors", icon: <FaBook />, current: true },
    ],
    title: "Majors, Users & Schedules",
    subtitle: "Manage user accounts by role, configure majors and semesters, and edit class schedules.",
    pill: "4 Roles",
    columns: ["Section", "Managed Data", "Portal"],
    rows: [
      {
        col1: "Users",
        sub: "Create & edit accounts by role",
        col2: "Students, Teachers, Directors, Admins",
        status: "/admin/users",
        tone: "slate",
      },
      {
        col1: "Majors & Semesters",
        sub: "Subjects, members, units & tasks",
        col2: "Programs & enrollments",
        status: "/admin/majors",
        tone: "blue",
      },
      {
        col1: "Class Schedules",
        sub: "Weekly slots per major & semester",
        col2: "Schedule manager",
        status: "Active",
        tone: "green",
      },
    ],
  },
};

function Landing() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [activeRole, setActiveRole] = useState("student");

  const isAuthenticated = Boolean(user && token && localStorage.getItem("token"));
  const destination = isAuthenticated
    ? getDashboardPath(user?.role?.role?.toLowerCase())
    : "/login";

  const demo = ROLE_DEMOS[activeRole];

  return (
    <div className="lp">
      {/* ==================== TOP NAV ==================== */}
      <nav className="lp-nav">
        <div className="lp-container lp-nav-inner">
          <a href="#top" className="lp-brand">
            <span className="lp-brand-mark">X</span>
            <span>
              School<span className="lp-brand-x">X</span>
            </span>
          </a>

          <div className="lp-nav-links">
            <a href="#preview">Portals</a>
            <a href="#modules">Modules</a>
          </div>

          <button
            type="button"
            className="lp-btn-primary"
            onClick={() => navigate(destination)}
          >
            <span>{isAuthenticated ? "Dashboard" : "Log in"}</span>
            <FaArrowRight size={12} />
          </button>
        </div>
      </nav>

      {/* ==================== HERO + LIVE SHELL PREVIEW ==================== */}
      <section id="top" className="lp-hero">
        <div className="lp-container">
          <div className="lp-hero-top">
            <h1>
              Academic operations built for <span>every role.</span>
            </h1>
            <p className="lp-hero-sub">
              SchoolX brings courses, file submissions, teacher feedback, daily
              attendance, class schedules, and CSV reporting into one fast
              platform for Students, Teachers, Directors, and Admins.
            </p>

            <div className="lp-hero-actions">
              <button
                type="button"
                className="lp-btn-primary lp-btn-lg"
                onClick={() => navigate(destination)}
              >
                <span>
                  {isAuthenticated ? "Open Dashboard" : "Log in to SchoolX"}
                </span>
                <FaArrowRight size={13} />
              </button>

              <a href="#modules" className="lp-btn-ghost">
                Explore modules
              </a>
            </div>
          </div>

          {/* Interactive SchoolX App Preview */}
          <div id="preview" className="lp-app-shell">
            <div className="lp-shell-topbar">
              <span className="lp-shell-brand">
                School<span>X</span>
              </span>

              <div className="lp-role-switcher" role="tablist" aria-label="Switch role preview">
                {Object.entries(ROLE_DEMOS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeRole === key}
                    className={`lp-role-btn ${activeRole === key ? "is-active" : ""}`}
                    onClick={() => setActiveRole(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <span className="lp-shell-route">{demo.route}</span>
            </div>

            <div className="lp-shell-main">
              <div className="lp-shell-sidebar">
                <div className="lp-shell-nav">
                  {demo.nav.map((item) => (
                    <div
                      key={item.label}
                      className={`lp-shell-nav-item ${item.current ? "is-current" : ""}`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="lp-shell-user">
                  <span className="lp-shell-avatar">{demo.userInitials}</span>
                  <div>
                    <strong>{demo.userName}</strong>
                    <span>{demo.userRole}</span>
                  </div>
                </div>
              </div>

              <div className="lp-shell-content">
                <div className="lp-shell-header">
                  <div>
                    <h2>{demo.title}</h2>
                    <p>{demo.subtitle}</p>
                  </div>
                  <span className="lp-shell-action-pill">{demo.pill}</span>
                </div>

                <div className="lp-shell-table-box">
                  <table className="lp-shell-table">
                    <thead>
                      <tr>
                        {demo.columns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {demo.rows.map((row) => (
                        <tr key={row.col1}>
                          <td>
                            <strong>{row.col1}</strong>
                            <span className="lp-td-sub">{row.sub}</span>
                          </td>
                          <td>{row.col2}</td>
                          <td>
                            <span className={`lp-status ${row.tone}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BENTO MODULES ==================== */}
      <section id="modules" className="lp-bento-section">
        <div className="lp-container">
          <div className="lp-section-head">
            <h2>Core modules inside EduX.</h2>
            <p>
              Everything connects to the same academic database—no duplicate
              lists or manual reconciliations between portals.
            </p>
          </div>

          <div className="lp-bento-grid">
            {/* 7 cols: Grading & Feedback */}
            <div className="lp-bento-card lp-span-7">
              <div>
                <span className="lp-bento-label">Coursework</span>
                <h3>Assignments, file uploads &amp; teacher feedback</h3>
                <p>
                  Teachers attach reference files when creating tasks, grade
                  incoming submissions, and leave direct written feedback visible
                  on the student&apos;s homework screen.
                </p>
              </div>

              <div className="lp-widget-box">
                <div className="lp-widget-row">
                  <strong>Relational Normalization Lab.pdf</strong>
                  <span className="lp-status green">Grade: 96 / 100</span>
                </div>
                <div className="lp-feedback-quote">
                  &ldquo;Clean 3NF decomposition and solid foreign key design.
                  Great work documenting the indexing trade-offs.&rdquo;
                </div>
              </div>
            </div>

            {/* 5 cols: Attendance */}
            <div className="lp-bento-card lp-span-5">
              <div>
                <span className="lp-bento-label">Attendance</span>
                <h3>Daily session tracking</h3>
                <p>
                  Mark Present, Late, or Absent by date with automatic
                  attendance percentages synced to student course pages.
                </p>
              </div>

              <div className="lp-widget-box">
                <div className="lp-att-pills">
                  <span className="lp-att-pill is-present">Present</span>
                  <span className="lp-att-pill">Late</span>
                  <span className="lp-att-pill">Absent</span>
                </div>
                <div className="lp-widget-row">
                  <span style={{ color: "#475569", fontSize: "0.78rem" }}>
                    Course attendance rate
                  </span>
                  <strong>94%</strong>
                </div>
                <div className="lp-progress-track">
                  <div className="lp-progress-fill" />
                </div>
              </div>
            </div>

            {/* 4 cols: Thematic Units */}
            <div className="lp-bento-card lp-span-4">
              <div>
                <span className="lp-bento-label">Curriculum</span>
                <h3>Thematic units &amp; notices</h3>
                <p>
                  Structure every subject into ordered units and broadcast
                  course announcements directly to enrolled students.
                </p>
              </div>

              <div className="lp-widget-box">
                <div className="lp-widget-row">
                  <strong>Unit 1 · Foundations</strong>
                  <span className="lp-status slate">3 tasks</span>
                </div>
                <div className="lp-widget-row">
                  <strong>Unit 2 · SQL &amp; Joins</strong>
                  <span className="lp-status blue">Active</span>
                </div>
              </div>
            </div>

            {/* 4 cols: Schedules */}
            <div className="lp-bento-card lp-span-4">
              <div>
                <span className="lp-bento-label">Planning</span>
                <h3>Majors &amp; class schedules</h3>
                <p>
                  View weekly class schedules on your dashboard and manage
                  timetables by major and semester in the Admin portal.
                </p>
              </div>

              <div className="lp-mini-schedule">
                <div className="lp-sched-slot">
                  <strong>Mon</strong>
                  <span>09:00 · DB</span>
                </div>
                <div className="lp-sched-slot">
                  <strong>Wed</strong>
                  <span>11:00 · SE</span>
                </div>
                <div className="lp-sched-slot">
                  <strong>Fri</strong>
                  <span>08:00 · OS</span>
                </div>
              </div>
            </div>

            {/* 4 cols: CSV Export */}
            <div className="lp-bento-card lp-span-4">
              <div>
                <span className="lp-bento-label">Reporting</span>
                <h3>Instant CSV exports</h3>
                <p>
                  Export grades, attendance logs, and semester student reports
                  ready for Excel with a single click.
                </p>
              </div>

              <div className="lp-csv-preview">
                <div className="lp-csv-header">
                  <FaFileCsv style={{ marginRight: "6px" }} />
                  student,date,status,rate
                </div>
                <div>Andrea Morales,2026-11-24,present,95%</div>
                <div>Carlos Mendoza,2026-11-24,late,90%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM ACCESS BAR ==================== */}
      <section className="lp-bottom-cta">
        <div className="lp-container lp-bottom-inner">
          <div>
            <h2>Sign in to your SchoolX account</h2>
            <p>
              Access your Student, Teacher, Director, or Administrator portal.
            </p>
          </div>

          <button
            type="button"
            className="lp-btn-primary lp-btn-lg"
            onClick={() => navigate(destination)}
          >
            <span>{isAuthenticated ? "Go to Dashboard" : "Log in"}</span>
            <FaArrowRight size={13} />
          </button>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="lp-footer">
        <div className="lp-container lp-footer-inner">
          <span>
            <strong>SchoolX</strong> · EduX Academic Management
          </span>
          <span>Students · Teachers · Directors · Administrators</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
