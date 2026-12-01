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
      { label: "Dashboard", icon: <FaCalendarAlt /> },
      { label: "Subjects", icon: <FaBook />, current: true },
      { label: "Homework", icon: <FaTasks /> },
    ],
    title: "My Subjects & Progress",
    subtitle: "Enrolled courses, attendance percentage, and latest graded work.",
    pill: "Export Grades CSV",
    columns: ["Subject", "Attendance", "Latest Status"],
    rows: [
      {
        col1: "Database Systems",
        sub: "Unit 3 · Normalization",
        col2: "95% (19/20)",
        status: "Graded · 96",
        tone: "green",
      },
      {
        col1: "Software Engineering",
        sub: "Unit 2 · System Architecture",
        col2: "90% (18/20)",
        status: "Submitted",
        tone: "blue",
      },
      {
        col1: "Operating Systems",
        sub: "Unit 4 · Process Scheduling",
        col2: "85% (17/20)",
        status: "Due Friday",
        tone: "amber",
      },
    ],
  },
  teacher: {
    label: "Teacher",
    route: "/teacher/subjects/14/attendance",
    userInitials: "DR",
    userName: "Prof. Daniel Ruiz",
    userRole: "Teacher · CS",
    nav: [
      { label: "Dashboard", icon: <FaCalendarAlt /> },
      { label: "Subjects", icon: <FaBook /> },
      { label: "Attendance", icon: <FaClipboardCheck />, current: true },
      { label: "Submissions", icon: <FaTasks /> },
    ],
    title: "Database Systems — Attendance & Grading",
    subtitle: "Daily session log with automatic rate calculation and feedback.",
    pill: "Export Attendance CSV",
    columns: ["Student", "Rate", "Today"],
    rows: [
      {
        col1: "Andrea Morales",
        sub: "Lab 3 · Feedback saved",
        col2: "96%",
        status: "Present",
        tone: "green",
      },
      {
        col1: "Carlos Mendoza",
        sub: "Lab 3 · Graded 89",
        col2: "88%",
        status: "Late",
        tone: "amber",
      },
      {
        col1: "Sofia Navarro",
        sub: "Lab 3 · Ready to grade",
        col2: "92%",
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
    userRole: "Academic Director",
    nav: [
      { label: "Dashboard", icon: <FaCalendarAlt /> },
      { label: "Students", icon: <FaUsers />, current: true },
      { label: "Teachers", icon: <FaClipboardCheck /> },
      { label: "Subjects", icon: <FaBook /> },
    ],
    title: "Semester 4 — Student Roster",
    subtitle: "Inspect enrollments, teacher assignments, and semester reports.",
    pill: "Export Report CSV",
    columns: ["Metric", "Coverage", "Status"],
    rows: [
      {
        col1: "Enrolled Students",
        sub: "Computer Science · 6 subjects",
        col2: "42 active",
        status: "CSV Ready",
        tone: "blue",
      },
      {
        col1: "Assigned Faculty",
        sub: "Thematic units published",
        col2: "8 teachers",
        status: "Complete",
        tone: "green",
      },
      {
        col1: "Average Attendance",
        sub: "Across all recorded sessions",
        col2: "91%",
        status: "On Track",
        tone: "slate",
      },
    ],
  },
  admin: {
    label: "Admin",
    route: "/admin/majors/2/schedules",
    userInitials: "AD",
    userName: "System Admin",
    userRole: "Administrator",
    nav: [
      { label: "Dashboard", icon: <FaCalendarAlt /> },
      { label: "Users", icon: <FaUsers /> },
      { label: "Majors & Schedules", icon: <FaBook />, current: true },
    ],
    title: "Majors, Semesters & Schedules",
    subtitle: "Manage user accounts, academic programs, and weekly schedules.",
    pill: "4 Active Roles",
    columns: ["Module", "Scope", "State"],
    rows: [
      {
        col1: "Academic Majors",
        sub: "Semesters & subject mappings",
        col2: "4 majors",
        status: "Active",
        tone: "green",
      },
      {
        col1: "Weekly Schedules",
        sub: "Filtered by major & semester",
        col2: "24 blocks",
        status: "Published",
        tone: "blue",
      },
      {
        col1: "Role Directory",
        sub: "JWT authenticated accounts",
        col2: "All portals",
        status: "Secured",
        tone: "slate",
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
                  Filter calendars by major and semester so students, faculty,
                  and admins always reference the same weekly timetable.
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
                  Export grades, attendance logs, and semester rosters ready for
                  Excel with a single click.
                </p>
              </div>

              <div className="lp-csv-preview">
                <div className="lp-csv-header">
                  <FaFileCsv style={{ marginRight: "6px" }} />
                  student,grade,attendance
                </div>
                <div>Andrea Morales,96,95%</div>
                <div>Carlos Mendoza,89,88%</div>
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
