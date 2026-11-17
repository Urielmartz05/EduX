import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetSubjects,
  GetTeacherData,
} from "../../services/TeacherService.js";
import Calendar from "../../components/Calendar.jsx";
import BannerSvg from "../../components/BannerSvg.jsx";

import "../../styles/subjects.css";

function TeacherSubjects() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();

  /* =========================================================
     1. CALENDAR CONFIGURATION & STATE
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

  const [teacherData, setTeacherData] = useState(null);
  const [subjects, setSubjects] = useState([]);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchTeacherData = async () => {
      try {
        const res = await GetTeacherData(authUser.id);
        setTeacherData(res.data);
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      }
    };

    fetchTeacherData();
  }, [authUser]);

  useEffect(() => {
    if (!teacherData?.teacherSubjects?.length) return;

    const fetchTeacherSubjects = async () => {
      try {
        const subjectIds = teacherData.teacherSubjects.map((ts) => ts.subjectId);
        const subjectResponses = await Promise.all(
          subjectIds.map((id) => GetSubjects(id))
        );

        setSubjects(subjectResponses.map((res) => res.data));
      } catch (error) {
        console.error("Error fetching teacher subjects:", error);
      }
    };

    fetchTeacherSubjects();
  }, [teacherData]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const assignedSubjects = subjects.map((subject) => ({
    id: subject.id,
    name: subject.subjectName,
    description: subject.description || "Manage course content and students.",
    color: subject.color || "#3B82F6",
  }));

  const calendarEvents = subjects.flatMap((subject) =>
    (subject.schedules || []).map((schedule) => ({
      title: subject.subjectName,
      day: schedule.dayOfWeek,
      startTime: schedule.startTime,
      finishTime: schedule.finishTime,
      color: subject.color || "#3B82F6",
      id: subject.id,
    }))
  );

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== SUBJECTS BANNER ==================== */}
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">My Subjects</span>
          <p>Courses and students under your charge</p>
        </div>

        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      {/* ==================== SUBJECT CARDS GRID ==================== */}
      <div className="subjects-grid">
        {assignedSubjects.map((subject) => (
          <div
            key={subject.id}
            className="subject-card"
            onClick={() => navigate(`/teacher/subjects/${subject.id}`)}
            style={{
              "--subject-color": subject.color,
            }}
          >
            <div
              className="subject-card-cover"
              style={{
                background: `linear-gradient(135deg, ${subject.color}dd, ${subject.color}88)`,
              }}
            >
              <svg
                className="subject-card-pattern"
                viewBox="0 0 320 110"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="275" cy="24" r="44" fill="rgba(255,255,255,0.14)" />
                <circle cx="40" cy="96" r="34" fill="rgba(255,255,255,0.1)" />
              </svg>
              <FaBookOpen className="subject-cover-icon" />
            </div>

            <div className="subject-card-body">
              <div className="subject-card-header">
                <h3>{subject.name}</h3>
              </div>
              <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.45 }}>
                {subject.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ==================== WEEKLY CALENDAR ==================== */}
      <Calendar days={days} hours={hours} events={calendarEvents} />
    </>
  );
}

export default TeacherSubjects;
