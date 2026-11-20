import { useEffect, useState } from "react";
import {
  FaBook,
  FaChalkboardTeacher,
  FaChartLine,
  FaUserGraduate,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetDirectorData,
  GetStudentSubjects,
  GetStudents,
  GetSubjects,
  GetTeachers,
} from "../../services/DirectorService.js";
import Calendar from "../../components/Calendar.jsx";
import "../../styles/dashboard.css";

function DirectorDashboard() {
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
  const [directorData, setDirectorData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [studentSubjects, setStudentSubjects] = useState([]);

  /* =========================================================
     3. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchDirectorDashboard = async () => {
      try {
        const [dirRes, subsRes, studRes, teachRes, ssRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetSubjects(),
          GetStudents(),
          GetTeachers(),
          GetStudentSubjects(),
        ]);

        setDirectorData(dirRes.data);
        setSubjects(subsRes.data || []);
        setStudents(studRes.data || []);
        setTeachers(teachRes.data || []);
        setStudentSubjects(ssRes.data || []);
      } catch (error) {
        console.error("Error fetching director dashboard:", error);
      }
    };

    fetchDirectorDashboard();
  }, [authUser]);

  /* =========================================================
     4. DERIVED DATA
     ========================================================= */
  const majorId = directorData?.majorId;

  const majorSubjects = subjects.filter((subject) =>
    (subject.subjectMajors || []).some((sm) => sm.majorId === majorId)
  );
  const majorSubjectIds = majorSubjects.map((s) => s.id);

  const majorStudents = students.filter((st) => st.majorId === majorId);

  const managedTeachers = teachers.filter((teacher) =>
    (teacher.teacherSubjects || []).some((ts) =>
      majorSubjectIds.includes(ts.subjectId)
    )
  );

  const majorEnrollments = studentSubjects.filter((ss) =>
    majorSubjectIds.includes(ss.subjectId)
  );
  const gradedEnrollments = majorEnrollments.filter(
    (ss) => ss.finalGrade !== null && ss.finalGrade !== undefined
  );
  const majorAverage = gradedEnrollments.length
    ? (
        gradedEnrollments.reduce((acc, ss) => acc + Number(ss.finalGrade), 0) /
        gradedEnrollments.length
      ).toFixed(1)
    : "0.0";

  const events = majorSubjects.flatMap((subject) =>
    (subject.schedules || []).map((schedule) => ({
      title: subject.subjectName,
      day: schedule.dayOfWeek,
      startTime: schedule.startTime,
      finishTime: schedule.finishTime,
      color: subject.color || "#3B82F6",
      id: subject.id,
      semester:
        majorStudents.find((st) =>
          (st.studentSubjects || []).some((ss) => ss.subjectId === subject.id)
        )?.semester || 1,
    }))
  );

  const kpis = {
    students: {
      value: majorStudents.length,
      label: "Students in Major",
      icon: <FaUserGraduate />,
      accent: "#3b82f6",
    },
    teachers: {
      value: managedTeachers.length,
      label: "Managed Teachers",
      icon: <FaChalkboardTeacher />,
      accent: "#8b5cf6",
    },
    subjects: {
      value: majorSubjects.length,
      label: "Major Subjects",
      icon: <FaBook />,
      accent: "#10b981",
    },
    average: {
      value: majorAverage,
      label: "Major Average",
      icon: <FaChartLine />,
      accent: "#f59e0b",
    },
  };

  /* =========================================================
     5. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== KPIs SECTION ==================== */}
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

      {/* ==================== CALENDAR SECTION ==================== */}
      <Calendar
        days={days}
        hours={hours}
        events={events}
        ShowTime={true}
        showSemesterFilter={true}
      />
    </>
  );
}

export default DirectorDashboard;
