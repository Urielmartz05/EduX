import "../styles/landing.css";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBookOpen,
  FaBullhorn,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaCheckCircle,
  FaClipboardCheck,
  FaCommentDots,
  FaFileCsv,
  FaGraduationCap,
  FaShieldAlt,
  FaSignInAlt,
  FaTasks,
  FaUserTie,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

function getDashboardPath(roleName) {
  if (roleName === "teacher") return "/teacher/dashboard";
  if (roleName === "director") return "/director/dashboard";
  if (roleName === "admin") return "/admin/dashboard";
  return "/dashboard";
}

const FEATURES = [
  {
    icon: <FaTasks />,
    title: "Assignments & File Uploads",
    description:
      "Teachers publish assignments with attached resources and due dates while students submit work and track status in real time.",
  },
  {
    icon: <FaCommentDots />,
    title: "Grading & Personalized Feedback",
    description:
      "Evaluate student submissions, assign grades, and share direct written feedback visible right inside each homework detail page.",
  },
  {
    icon: <FaClipboardCheck />,
    title: "Daily Attendance Tracking",
    description:
      "Record Present, Late, or Absent per subject and date with automatic attendance percentage calculations for teachers and students.",
  },
  {
    icon: <FaBookOpen />,
    title: "Thematic Units & Announcements",
    description:
      "Structure every course into ordered thematic blocks and broadcast course announcements so everyone stays aligned.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Majors, Semesters & Schedules",
    description:
      "Organize academic programs by major and semester, assign teachers and students to subjects, and maintain unified schedules.",
  },
  {
    icon: <FaFileCsv />,
    title: "One-Click CSV Reports",
    description:
      "Export student grades, subject attendance records, and semester reports to CSV ready for Excel or institutional archiving.",
  },
];

const ROLES = [
  {
    id: "student",
    icon: <FaGraduationCap />,
    iconClass: "is-student",
    title: "Students",
    subtitle: "Stay on top of classes, tasks, and progress",
    items: [
      "Access enrolled subjects, thematic units, and course announcements.",
      "Submit assignments online and review grades with teacher feedback.",
      "Monitor attendance rates per subject and export personal grade CSVs.",
    ],
  },
  {
    id: "teacher",
    icon: <FaChalkboardTeacher />,
    iconClass: "is-teacher",
    title: "Teachers",
    subtitle: "Run courses, grade faster, and track attendance",
    items: [
      "Create assignments with attachments, organize units, and post updates.",
      "Review received submissions, grade work, and provide written feedback.",
      "Take daily attendance and export subject grade and attendance CSVs.",
    ],
  },
  {
    id: "director",
    icon: <FaUserTie />,
    iconClass: "is-director",
    title: "Directors",
    subtitle: "Supervise academic performance across semesters",
    items: [
      "Oversee students, teachers, and subjects grouped by semester.",
      "Inspect individual student progress, enrollments, and course structures.",
      "Generate and download semester student reports in CSV format.",
    ],
  },
  {
    id: "admin",
    icon: <FaShieldAlt />,
    iconClass: "is-admin",
    title: "Administrators",
    subtitle: "Configure the entire institutional structure",
    items: [
      "Create and manage user accounts across all four platform roles.",
      "Define academic majors, semesters, subjects, and member enrollments.",
      "Build and maintain class schedules across majors and semesters.",
    ],
  },
];

function Landing() {
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const isAuthenticated = Boolean(user && token && localStorage.getItem("token"));
  const destination = isAuthenticated
    ? getDashboardPath(user?.role?.role?.toLowerCase())
    : "/login";
  const ctaLabel = isAuthenticated ? "Go to Dashboard" : "Log In";

  return (
    <div className="landing-page">
      {/* ==================== NAVIGATION ==================== */}
      <nav className="landing-nav">
        <div className="landing-nav-inner">
          <a href="#top" className="landing-brand">
            <span>
              School<span className="landing-brand-accent">X</span>
            </span>
          </a>

          <div className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#roles">Roles</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <button
            type="button"
            className="landing-nav-cta"
            onClick={() => navigate(destination)}
          >
            <FaSignInAlt />
            <span>{ctaLabel}</span>
          </button>
        </div>
      </nav>

      {/* ==================== HERO ==================== */}
      <section id="top" className="landing-hero">
        <div className="landing-hero-inner">
          <div>
            <span className="landing-eyebrow">
              <FaBullhorn /> EduX Academic Management Platform
            </span>

            <h1>
              Manage courses, grades, and attendance in{" "}
              <span className="landing-hero-highlight">one unified space</span>.
            </h1>

            <p className="landing-hero-subtitle">
              SchoolX connects students, teachers, directors, and administrators
              with dedicated role-based dashboards for coursework, feedback,
              daily attendance, class schedules, and instant CSV reporting.
            </p>

            <div className="landing-hero-actions">
              <button
                type="button"
                className="landing-btn-primary"
                onClick={() => navigate(destination)}
              >
                <span>{isAuthenticated ? "Open Dashboard" : "Log In to SchoolX"}</span>
                <FaArrowRight />
              </button>

              <a href="#features" className="landing-btn-secondary">
                Explore Features
              </a>
            </div>

            <div className="landing-hero-stats">
              <div className="landing-stat-item">
                <span className="landing-stat-value">4 Portals</span>
                <span className="landing-stat-label">Role-based workspaces</span>
              </div>
              <div className="landing-stat-item">
                <span className="landing-stat-value">100%</span>
                <span className="landing-stat-label">Centralized academic data</span>
              </div>
              <div className="landing-stat-item">
                <span className="landing-stat-value">CSV Ready</span>
                <span className="landing-stat-label">Grades & attendance exports</span>
              </div>
            </div>
          </div>

          {/* Visual Preview Card */}
          <div className="landing-preview-card" aria-hidden="true">
            <div className="landing-preview-topbar">
              <div className="landing-preview-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="landing-preview-badge">Live Academic Overview</span>
            </div>

            <div className="landing-preview-grid">
              <div className="landing-preview-metric">
                <span className="landing-preview-metric-label">
                  <FaClipboardCheck /> Attendance Rate
                </span>
                <span className="landing-preview-metric-value">94%</span>
                <span className="landing-preview-metric-sub">
                  Present &amp; Late tracked daily
                </span>
              </div>

              <div className="landing-preview-metric">
                <span className="landing-preview-metric-label">
                  <FaTasks /> Submissions Graded
                </span>
                <span className="landing-preview-metric-value">28 / 30</span>
                <span className="landing-preview-metric-sub">
                  With direct teacher feedback
                </span>
              </div>
            </div>

            <div className="landing-preview-list">
              <div className="landing-preview-row">
                <div>
                  <strong>Database Systems · Unit 3</strong>
                  <span>Relational Normalization Lab</span>
                </div>
                <span className="landing-preview-pill is-green">Graded · 96</span>
              </div>

              <div className="landing-preview-row">
                <div>
                  <strong>Software Engineering · Attendance</strong>
                  <span>Daily session recorded</span>
                </div>
                <span className="landing-preview-pill is-blue">Present</span>
              </div>

              <div className="landing-preview-row">
                <div>
                  <strong>Semester 4 · Academic Report</strong>
                  <span>Grades &amp; enrollment summary</span>
                </div>
                <span className="landing-preview-pill is-amber">Export CSV</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURES ==================== */}
      <section id="features" className="landing-section">
        <div className="landing-section-header">
          <span className="landing-section-tag">Core Capabilities</span>
          <h2>Everything your institution needs to run smoothly</h2>
          <p>
            From daily classroom workflows to semester-level administration,
            SchoolX keeps courses, evaluations, and records synchronized.
          </p>
        </div>

        <div className="landing-features-grid">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="landing-feature-card">
              <span className="landing-feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ==================== ROLES ==================== */}
      <section id="roles" className="landing-section-alt">
        <div className="landing-section">
          <div className="landing-section-header">
            <span className="landing-section-tag">Role-Based Access</span>
            <h2>Tailored workspaces for every member of the campus</h2>
            <p>
              Sign in once and automatically land on the tools designed for your
              exact role and permissions.
            </p>
          </div>

          <div className="landing-roles-grid">
            {ROLES.map((role) => (
              <article key={role.id} className="landing-role-card">
                <div className="landing-role-header">
                  <span className={`landing-role-icon ${role.iconClass}`}>
                    {role.icon}
                  </span>
                  <div>
                    <h3>{role.title}</h3>
                    <span>{role.subtitle}</span>
                  </div>
                </div>

                <ul className="landing-role-list">
                  {role.items.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="landing-role-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section id="how-it-works" className="landing-section">
        <div className="landing-section-header">
          <span className="landing-section-tag">Simple Workflow</span>
          <h2>Get started in three steps</h2>
          <p>
            No complex setup required — your institutional account unlocks your
            personalized dashboard immediately.
          </p>
        </div>

        <div className="landing-steps-grid">
          <div className="landing-step-card">
            <span className="landing-step-number">1</span>
            <h3>Sign In Securely</h3>
            <p>
              Log in with your institutional email and password using JWT
              authentication tailored to your assigned role.
            </p>
          </div>

          <div className="landing-step-card">
            <span className="landing-step-number">2</span>
            <h3>Manage Your Academic Workspace</h3>
            <p>
              Review schedules, publish or submit assignments, record daily
              attendance, and communicate through announcements.
            </p>
          </div>

          <div className="landing-step-card">
            <span className="landing-step-number">3</span>
            <h3>Track Progress &amp; Export</h3>
            <p>
              Monitor grades, attendance percentages, and teacher feedback, or
              export clean CSV reports whenever you need them.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <div className="landing-cta-wrap">
        <div className="landing-cta-banner">
          <div>
            <h2>Ready to access your SchoolX workspace?</h2>
            <p>
              Sign in with your Student, Teacher, Director, or Administrator
              account to continue where you left off.
            </p>
          </div>

          <button
            type="button"
            className="landing-btn-primary"
            onClick={() => navigate(destination)}
          >
            <FaSignInAlt />
            <span>{isAuthenticated ? "Go to Dashboard" : "Go to Login"}</span>
          </button>
        </div>
      </div>

      {/* ==================== FOOTER ==================== */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <span className="landing-footer-brand">
            School<span className="landing-brand-accent">X</span>
          </span>
          <span>EduX Academic Management Platform</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
