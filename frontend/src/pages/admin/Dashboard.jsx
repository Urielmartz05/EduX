import { useEffect, useState } from "react";
import {
  FaChalkboardTeacher,
  FaUniversity,
  FaUserGraduate,
  FaUsers,
} from "react-icons/fa";
import {
  GetMajors,
  GetStudents,
  GetSubjects,
  GetTeachers,
  GetUsers,
} from "../../services/AdminService.js";
import Calendar from "../../components/Calendar.jsx";
import "../../styles/dashboard.css";

function AdminDashboard() {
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
     2. STATE
     ========================================================= */
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [majors, setMajors] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  /* =========================================================
     3. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    const fetchAdminDashboard = async () => {
      try {
        const [usersRes, studRes, teachRes, majorsRes, subsRes] =
          await Promise.all([
            GetUsers(),
            GetStudents(),
            GetTeachers(),
            GetMajors(),
            GetSubjects(),
          ]);

        setUsers(usersRes.data || []);
        setStudents(studRes.data || []);
        setTeachers(teachRes.data || []);
        setMajors(majorsRes.data || []);
        setSubjects(subsRes.data || []);
      } catch (error) {
        console.error("Error fetching admin dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminDashboard();
  }, []);

  /* =========================================================
     4. DERIVED DATA
     ========================================================= */
  const events = subjects.flatMap((subject) => {
    const links =
      (subject.subjectMajors || []).length > 0
        ? subject.subjectMajors
        : [{ majorId: null, semester: 1 }];

    return links.flatMap((sm) => {
      const majorObj = majors.find((m) => m.id === sm.majorId);
      return (subject.schedules || []).map((schedule) => ({
        title: subject.subjectName,
        day: schedule.dayOfWeek,
        startTime: schedule.startTime,
        finishTime: schedule.finishTime,
        color: subject.color || "#3B82F6",
        id: subject.id,
        major: majorObj?.majorName || "General",
        semester: sm.semester || 1,
      }));
    });
  });

  const kpis = {
    users: {
      value: users.length,
      label: "Total Users",
      icon: <FaUsers />,
      accent: "#3b82f6",
    },
    students: {
      value: students.length,
      label: "Total Students",
      icon: <FaUserGraduate />,
      accent: "#10b981",
    },
    teachers: {
      value: teachers.length,
      label: "Total Teachers",
      icon: <FaChalkboardTeacher />,
      accent: "#8b5cf6",
    },
    majors: {
      value: majors.length,
      label: "Total Majors",
      icon: <FaUniversity />,
      accent: "#f59e0b",
    },
  };

  /* =========================================================
     5. RENDER
     ========================================================= */
  return (
    <>
      {loading ? (
        <div className="ui-loading-state">
          <span className="ui-spinner" />
          <span>Loading dashboard...</span>
        </div>
      ) : (
        <>
          <div className="kpis">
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

          <Calendar
            days={days}
            hours={hours}
            events={events}
            ShowTime={true}
            showMajorFilter={true}
            showSemesterFilter={true}
          />
        </>
      )}
    </>
  );
}

export default AdminDashboard;
