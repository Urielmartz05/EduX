import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaChalkboardTeacher } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetDirectorData,
  GetSubjects,
  GetTeachers,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";

function DirectorTeachers() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [directorData, setDirectorData] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchTeachersData = async () => {
      try {
        const [dirRes, teachRes, subsRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetTeachers(),
          GetSubjects(),
        ]);

        setDirectorData(dirRes.data);
        setTeachers(teachRes.data || []);
        setSubjects(subsRes.data || []);
      } catch (error) {
        console.error("Error fetching teachers:", error);
      }
    };

    fetchTeachersData();
  }, [authUser]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const majorId = directorData?.majorId;
  const majorSubjectIds = subjects
    .filter((sub) =>
      (sub.subjectMajors || []).some((sm) => sm.majorId === majorId)
    )
    .map((s) => s.id);

  const teacherCards = teachers.map((teacher) => {
    const majorAssigned = (teacher.teacherSubjects || []).filter((ts) =>
      majorSubjectIds.includes(ts.subjectId)
    );
    const subjectNames = majorAssigned
      .map((ts) => subjects.find((s) => s.id === ts.subjectId)?.subjectName)
      .filter(Boolean);

    return {
      id: teacher.id,
      name: teacher.user
        ? `${teacher.user.firstName} ${teacher.user.lastName}`
        : `Teacher #${teacher.id}`,
      subjectsText: subjectNames.length
        ? subjectNames.join(", ")
        : "No subjects assigned in this major yet.",
      color: "#3b82f6",
    };
  });

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER ==================== */}
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">Teachers</span>
          <p>{directorData?.major?.majorName || "Major"} · Faculty Management</p>
        </div>

        <BannerSvg variant="detail" className="subjects-banner-svg" />
      </div>

      {/* ==================== TEACHER CARDS GRID ==================== */}
      <div className="subjects-grid">
        {teacherCards.map((teacher) => (
          <div
            key={teacher.id}
            className="subject-card"
            onClick={() => navigate(`/director/teachers/${teacher.id}`)}
          >
            <div
              className="subject-card-cover"
              style={{
                background: "linear-gradient(135deg, #3b82f6dd, #6366f188)",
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
              <FaChalkboardTeacher className="subject-cover-icon" />
            </div>

            <div className="subject-card-body">
              <div className="subject-card-header">
                <h3>{teacher.name}</h3>
              </div>
              <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.45 }}>
                {teacher.subjectsText}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default DirectorTeachers;
