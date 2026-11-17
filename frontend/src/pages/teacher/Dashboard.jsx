import { useEffect, useState } from "react";
import {
  FaBook,
  FaCheckCircle,
  FaClock,
  FaUserGraduate,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetStudentSubjects,
  GetSubjects,
  GetTaskSubmissions,
  GetTeacherData,
} from "../../services/TeacherService.js";
import Calendar from "../../components/Calendar.jsx";
import "../../styles/dashboard.css";

function TeacherDashboard() {
  /* =========================================================
     1. CALENDAR CONFIGURATION
     ========================================================= */
  const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const hours = [
    "07:00 AM",
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
  ];

  /* =========================================================
     2. CONTEXT & STATE
     ========================================================= */
  const { user: authUser } = useAuth();
  const [teacherData, setTeacherData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [studentSubjects, setStudentSubjects] = useState([]);
  const [taskSubmissions, setTaskSubmissions] = useState([]);

  /* =========================================================
     3. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchTeacherData = async () => {
      try {
        const res = await GetTeacherData(authUser.id);
        setTeacherData(res.data);
        console.log("Fetched teacher data:", res.data);
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      }
    };

    fetchTeacherData();
  }, [authUser]);

  useEffect(() => {
    if (!teacherData?.teacherSubjects?.length) return;

    const fetchAssignedSubjects = async () => {
      try {
        const subjectIds = teacherData.teacherSubjects.map((ts) => ts.subjectId);
        const [subjectResponses, enrollmentsRes, submissionsRes] =
          await Promise.all([
            Promise.all(subjectIds.map((id) => GetSubjects(id))),
            GetStudentSubjects(),
            GetTaskSubmissions(),
          ]);

        setSubjects(subjectResponses.map((res) => res.data));
        setStudentSubjects(
          (enrollmentsRes.data || []).filter((ss) =>
            subjectIds.includes(ss.subjectId)
          )
        );
        setTaskSubmissions(
          (submissionsRes.data || []).filter((sub) =>
            subjectIds.includes(sub.task?.subjectId)
          )
        );
      } catch (error) {
        console.error("Error fetching teacher dashboard data:", error);
      }
    };

    fetchAssignedSubjects();
  }, [teacherData]);

  /* =========================================================
     4. HELPER FUNCTIONS
     ========================================================= */
  function getUniqueStudentsCount() {
    const ids = new Set(studentSubjects.map((ss) => ss.studentId));
    return ids.size;
  }

  function getPendingSubmissions() {
    return taskSubmissions.filter(
      (sub) => sub.grade === null || sub.grade === undefined
    ).length;
  }

  function getGradedSubmissions() {
    return taskSubmissions.filter(
      (sub) => sub.grade !== null && sub.grade !== undefined
    ).length;
  }

  /* =========================================================
     5. DERIVED DATA
     ========================================================= */
  const events = subjects.flatMap((subject) =>
    (subject.schedules || []).map((schedule) => ({
      title: subject.subjectName,
      day: schedule.dayOfWeek,
      startTime: schedule.startTime,
      finishTime: schedule.finishTime,
      color: subject.color || "#3B82F6",
      id: subject.id,
    }))
  );

  const kpis = {
    subjects: {
      value: subjects.length,
      label: "Assigned Subjects",
      icon: <FaBook />,
      accent: "#3b82f6",
    },
    students: {
      value: getUniqueStudentsCount(),
      label: "Students",
      icon: <FaUserGraduate />,
      accent: "#8b5cf6",
    },
    pendingSubmissions: {
      value: getPendingSubmissions(),
      label: "Pending to Grade",
      icon: <FaClock />,
      accent: "#f59e0b",
    },
    gradedSubmissions: {
      value: getGradedSubmissions(),
      label: "Graded Submissions",
      icon: <FaCheckCircle />,
      accent: "#10b981",
    },
  };

  const user = {
    Name: authUser ? `${authUser.firstName} ${authUser.lastName}` : "-",
    Email: authUser?.email || "-",
    Subjects: subjects.length,
    Id: teacherData?.id || authUser?.id || "-",
  };

  /* =========================================================
     6. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== WELCOME SECTION (BRIEF) ==================== */}
      <div className="brief-content">
        <div className="brief-content-data">
          <span id="welcome-message">Welcome Back!</span>

          <div
            className="user-info"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            {Object.entries(user).map(([key, value], index) => (
              <p key={index}>
                <span style={{ fontWeight: "bold" }}>{key}: </span>
                {value}
              </p>
            ))}
          </div>
        </div>

        <div className="brief-content-image">
          <svg
            className="welcome-svg"
            viewBox="0 0 420 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="355" cy="36" r="34" fill="rgba(96, 165, 250, 0.14)" />
            <circle cx="62" cy="118" r="24" fill="rgba(129, 140, 248, 0.14)" />
            <rect
              x="24"
              y="26"
              width="124"
              height="94"
              rx="12"
              fill="rgba(255, 255, 255, 0.07)"
              stroke="rgba(255, 255, 255, 0.16)"
            />
            <rect x="38" y="42" width="52" height="7" rx="3.5" fill="#38bdf8" />
            <rect x="42" y="92" width="14" height="16" rx="3" fill="#60a5fa" />
            <rect x="64" y="78" width="14" height="30" rx="3" fill="#818cf8" />
            <rect x="86" y="66" width="14" height="42" rx="3" fill="#34d399" />
            <rect x="108" y="84" width="14" height="24" rx="3" fill="#f59e0b" />

            <rect
              x="164"
              y="18"
              width="156"
              height="104"
              rx="14"
              fill="rgba(255, 255, 255, 0.09)"
              stroke="rgba(255, 255, 255, 0.18)"
            />
            <rect x="182" y="36" width="76" height="9" rx="4.5" fill="#60a5fa" />
            <rect
              x="182"
              y="55"
              width="116"
              height="7"
              rx="3.5"
              fill="rgba(203, 213, 225, 0.45)"
            />
            <rect
              x="182"
              y="70"
              width="92"
              height="7"
              rx="3.5"
              fill="rgba(203, 213, 225, 0.3)"
            />
            <rect
              x="182"
              y="90"
              width="116"
              height="10"
              rx="5"
              fill="rgba(255, 255, 255, 0.08)"
            />
            <rect x="182" y="90" width="78" height="10" rx="5" fill="#34d399" />

            <rect
              x="332"
              y="48"
              width="68"
              height="68"
              rx="14"
              fill="#1e293b"
              stroke="rgba(96, 165, 250, 0.45)"
            />
            <path
              d="M350 83L361 94L383 70"
              stroke="#34d399"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* ==================== KPIs SECTION ==================== */}
      <div
        className="kpis"
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: `repeat(${Object.keys(kpis).length}, 1fr)`,
          gap: "20px",
        }}
      >
        {Object.values(kpis).map((kpi, index) => (
          <div
            key={index}
            className="kpi"
            style={{ "--kpi-accent": kpi.accent }}
          >
            <div className="kpi-header">
              <p>{kpi.label}</p>
              <span className="kpi-icon">{kpi.icon}</span>
            </div>
            <h3>{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* ==================== CALENDAR SECTION ==================== */}
      <Calendar days={days} hours={hours} events={events} />
    </>
  );
}

export default TeacherDashboard;
