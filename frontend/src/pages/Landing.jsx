import "../styles/landing.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

function getDashboardPath(roleName) {
  if (roleName === "teacher") return "/teacher/dashboard";
  if (roleName === "director") return "/director/dashboard";
  if (roleName === "admin") return "/admin/dashboard";
  return "/dashboard";
}

const ROLE_VIEWS = {
  student: {
    label: "Student",
    route: "/subjects/database-systems",
    heading: "Classes, tasks, and attendance in one view.",
    description:
      "Students open each enrolled subject to follow thematic units, upload assignments, read teacher feedback, and track their attendance rate.",
    highlights: [
      "Submit coursework files before due dates",
      "Read numeric grades with written teacher feedback",
      "Export personal grade sheet to CSV anytime",
    ],
    tableTitle: "Enrolled Subjects & Status",
    tableMeta: "Semester 4",
    columns: ["Subject", "Attendance", "Latest Task"],
    rows: [
      {
        col1: "Database Systems",
        sub1: "Unit 3 · Normalization",
        col2: "95% (19/20)",
        tag: "Graded · 96",
        tagType: "ok",
      },
      {
        col1: "Software Engineering",
        sub1: "Unit 2 · Architecture",
        col2: "90% (18/20)",
        tag: "Submitted",
        tagType: "info",
      },
      {
        col1: "Operating Systems",
        sub1: "Unit 4 · Scheduling",
        col2: "85% (17/20)",
        tag: "Due Friday",
        tagType: "warn",
      },
    ],
  },
  teacher: {
    label: "Teacher",
    route: "/teacher/subjects/14/attendance",
    heading: "Run courses without spreadsheets scattered everywhere.",
    description:
      "Publish assignments with reference files, grade incoming submissions with written feedback, and record daily attendance in seconds.",
    highlights: [
      "Mark Present, Late, or Absent per class session",
      "Grade submissions and save personalized feedback",
      "Download subject grades and attendance as CSV",
    ],
    tableTitle: "Daily Attendance & Grading",
    tableMeta: "Database Systems",
    columns: ["Student", "Rate", "Session"],
    rows: [
      {
        col1: "Andrea Morales",
        sub1: "Lab 3 · Feedback saved",
        col2: "96%",
        tag: "Present",
        tagType: "ok",
      },
      {
        col1: "Carlos Mendoza",
        sub1: "Lab 3 · Graded 89",
        col2: "88%",
        tag: "Late",
        tagType: "warn",
      },
      {
        col1: "Sofia Navarro",
        sub1: "Lab 3 · Pending review",
        col2: "92%",
        tag: "Present",
        tagType: "ok",
      },
    ],
  },
  director: {
    label: "Director",
    route: "/director/students/semester/4",
    heading: "Clear oversight across semesters, teachers, and cohorts.",
    description:
      "Inspect student performance by semester, review subject rosters and thematic units, and export clean semester reports for academic boards.",
    highlights: [
      "Filter students and subjects by semester",
      "Drill down into any student's subject grades",
      "Export full semester student reports to CSV",
    ],
    tableTitle: "Semester 4 Academic Overview",
    tableMeta: "Computer Science",
    columns: ["Cohort / Area", "Coverage", "Report"],
    rows: [
      {
        col1: "Active Students",
        sub1: "Enrolled across 6 subjects",
        col2: "42 students",
        tag: "CSV Ready",
        tagType: "info",
      },
      {
        col1: "Assigned Faculty",
        sub1: "All units & syllabi active",
        col2: "8 teachers",
        tag: "Up to date",
        tagType: "ok",
      },
      {
        col1: "Course Completion",
        sub1: "Graded tasks & attendance logged",
        col2: "91% avg",
        tag: "On track",
        tagType: "neutral",
      },
    ],
  },
  admin: {
    label: "Administrator",
    route: "/admin/majors/2/schedules",
    heading: "Structure majors, schedules, and accounts cleanly.",
    description:
      "Configure the institutional backbone: manage user accounts by role, define academic majors and semesters, and maintain conflict-free schedules.",
    highlights: [
      "Create and update Student, Teacher, Director, and Admin users",
      "Manage majors, semesters, and subject enrollments",
      "Build and edit class schedules per major and semester",
    ],
    tableTitle: "Institutional Configuration",
    tableMeta: "System Control",
    columns: ["Module", "Scope", "Status"],
    rows: [
      {
        col1: "Academic Majors",
        sub1: "Semesters, subjects & enrollments",
        col2: "4 programs",
        tag: "Configured",
        tagType: "ok",
      },
      {
        col1: "Class Schedules",
        sub1: "Weekly blocks by semester",
        col2: "24 sessions",
        tag: "Published",
        tagType: "info",
      },
      {
        col1: "User Directory",
        sub1: "JWT role-based authentication",
        col2: "4 roles",
        tag: "Active",
        tagType: "neutral",
      },
    ],
  },
};

const CAPABILITIES = [
  {
    num: "01",
    title: "Assignments & file delivery",
    description:
      "Teachers attach guides or materials directly to each task; students upload submissions and track Pending, Submitted, Overdue, or Graded states.",
  },
  {
    num: "02",
    title: "Grading with written feedback",
    description:
      "Every submission supports both a numerical grade and direct written commentary from the teacher, immediately visible on the student's task page.",
  },
  {
    num: "03",
    title: "Daily attendance control",
    description:
      "Record Present, Late, or Absent by date for every subject. Attendance percentages update automatically for both teacher rosters and student course pages.",
  },
  {
    num: "04",
    title: "Thematic units, announcements & schedules",
    description:
      "Organize subjects into ordered thematic blocks, publish course announcements, and keep weekly class schedules aligned by major and semester.",
  },
  {
    num: "05",
    title: "CSV report exports",
    description:
      "Download UTF-8 CSV files ready for Excel across student grades, teacher subject rosters, daily attendance sheets, and director semester reports.",
  },
];

function Landing() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [activeRole, setActiveRole] = useState("student");

  const isAuthenticated = Boolean(user && token && localStorage.getItem("token"));
  const destination = isAuthenticated
    ? getDashboardPath(user?.role?.role?.toLowerCase())
    : "/login";

  const currentView = ROLE_VIEWS[activeRole];

  return (
    <div className="lp">
      {/* ==================== TOP BAR ==================== */}
      <nav className="lp-nav">
        <div className="lp-container lp-nav-inner">
          <a href="#top" className="lp-brand">
            <span>
              School<span className="lp-brand-x">X</span>
            </span>
            <span className="lp-brand-sub">EduX</span>
          </a>

          <div className="lp-nav-right">
            <div className="lp-nav-links">
              <a href="#workspaces">Workspaces</a>
              <a href="#capabilities">Capabilities</a>
            </div>

            <button
              type="button"
              className="lp-btn-ink"
              onClick={() => navigate(destination)}
            >
              <span>{isAuthenticated ? "Dashboard" : "Log in"}</span>
              <FaArrowRight size={12} />
            </button>
          </div>
        </div>
      </nav>

      {/* ==================== HERO ==================== */}
      <section id="top" className="lp-hero">
        <div className="lp-container lp-hero-grid">
          <div>
            <p className="lp-kicker">Academic Management System</p>
            <h1>
              Courses, attendance, and grades—<em>kept in order.</em>
            </h1>
            <p className="lp-hero-lead">
              SchoolX is the workspace behind EduX. Students submit coursework
              and follow their progress, teachers grade with feedback and take
              attendance, and directors oversee every semester from one shared
              record.
            </p>

            <div className="lp-hero-actions">
              <button
                type="button"
                className="lp-btn-ink lp-btn-lg"
                onClick={() => navigate(destination)}
              >
                <span>
                  {isAuthenticated ? "Open your dashboard" : "Log in to SchoolX"}
                </span>
                <FaArrowRight size={13} />
              </button>

              <a href="#workspaces" className="lp-link-quiet">
                Preview by role ↓
              </a>
            </div>
          </div>

          <aside className="lp-hero-ledger" aria-label="Platform overview">
            <div className="lp-ledger-row">
              <span className="lp-ledger-key">Portals</span>
              <span className="lp-ledger-val">Student, Teacher, Director, Admin</span>
            </div>
            <div className="lp-ledger-row">
              <span className="lp-ledger-key">Coursework</span>
              <span className="lp-ledger-val">Units, files, grades &amp; feedback</span>
            </div>
            <div className="lp-ledger-row">
              <span className="lp-ledger-key">Tracking</span>
              <span className="lp-ledger-val">Daily attendance &amp; schedules</span>
            </div>
            <div className="lp-ledger-row">
              <span className="lp-ledger-key">Reporting</span>
              <span className="lp-ledger-val">One-click CSV exports</span>
            </div>
          </aside>
        </div>
      </section>

      {/* ==================== INTERACTIVE ROLE WORKSPACE ==================== */}
      <section id="workspaces" className="lp-workspace-section">
        <div className="lp-container">
          <div className="lp-workspace-frame">
            <div className="lp-workspace-bar">
              <div className="lp-role-tabs" role="tablist" aria-label="Platform roles">
                {Object.entries(ROLE_VIEWS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeRole === key}
                    className={`lp-role-tab ${activeRole === key ? "is-active" : ""}`}
                    onClick={() => setActiveRole(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <span className="lp-workspace-route">{currentView.route}</span>
            </div>

            <div className="lp-workspace-body">
              <div className="lp-workspace-summary">
                <div>
                  <div className="lp-workspace-role-label">
                    {currentView.label} Portal
                  </div>
                  <h2>{currentView.heading}</h2>
                  <p>{currentView.description}</p>
                </div>

                <ul className="lp-workspace-highlights">
                  {currentView.highlights.map((point) => (
                    <li key={point}>
                      <span className="lp-bullet" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lp-workspace-table-wrap">
                <div className="lp-table-head-row">
                  <span className="lp-table-title">{currentView.tableTitle}</span>
                  <span className="lp-table-meta">{currentView.tableMeta}</span>
                </div>

                <table className="lp-demo-table">
                  <thead>
                    <tr>
                      {currentView.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentView.rows.map((row) => (
                      <tr key={row.col1}>
                        <td>
                          <strong>{row.col1}</strong>
                          <span className="lp-cell-sub">{row.sub1}</span>
                        </td>
                        <td>{row.col2}</td>
                        <td>
                          <span className={`lp-tag ${row.tagType}`}>{row.tag}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== EDITORIAL CAPABILITIES INDEX ==================== */}
      <section id="capabilities" className="lp-index-section">
        <div className="lp-container">
          <div className="lp-index-header">
            <h2>Built around real school workflows.</h2>
            <p>
              No bloated menus or disconnected tools—just the academic records
              students, teachers, directors, and administrators rely on every
              week.
            </p>
          </div>

          <div className="lp-index-list">
            {CAPABILITIES.map((item) => (
              <div key={item.num} className="lp-index-row">
                <span className="lp-index-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CLOSING CTA ==================== */}
      <section className="lp-closing">
        <div className="lp-container lp-closing-inner">
          <div>
            <h2>Ready to sign in?</h2>
            <p>
              Use your institutional credentials to enter your Student, Teacher,
              Director, or Administrator workspace.
            </p>
          </div>

          <button
            type="button"
            className="lp-btn-ink lp-btn-lg"
            onClick={() => navigate(destination)}
          >
            <span>{isAuthenticated ? "Go to dashboard" : "Go to login"}</span>
            <FaArrowRight size={13} />
          </button>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="lp-footer">
        <div className="lp-container lp-footer-inner">
          <span>
            <strong>SchoolX</strong> · EduX Academic Platform
          </span>
          <span>Students · Teachers · Directors · Administrators</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
