import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetDirectorData,
  GetStudents,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";

function DirectorStudents() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [directorData, setDirectorData] = useState(null);
  const [students, setStudents] = useState([]);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchStudentsData = async () => {
      try {
        const [dirRes, studRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetStudents(),
        ]);

        setDirectorData(dirRes.data);
        setStudents(studRes.data || []);
      } catch (error) {
        console.error("Error fetching major students:", error);
      }
    };

    fetchStudentsData();
  }, [authUser]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const majorId = directorData?.majorId;
  const majorStudents = students.filter((st) => st.majorId === majorId);

  const semesters = [
    ...new Set(majorStudents.map((st) => st.semester).filter(Boolean)),
  ].sort((a, b) => a - b);

  const semesterCards = semesters.map((sem) => ({
    semester: sem,
    title: `Semester ${sem}`,
    studentsCount: majorStudents.filter((st) => st.semester === sem).length,
    color: "#3b82f6",
  }));

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER ==================== */}
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">Students</span>
          <p>{directorData?.major?.majorName || "Major"} · Select a Semester</p>
        </div>

        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      {/* ==================== SEMESTER CARDS ==================== */}
      <div className="subjects-grid">
        {semesterCards.map((card) => (
          <div
            key={card.semester}
            className="subject-card"
            onClick={() =>
              navigate(`/director/students/semester/${card.semester}`)
            }
            style={{ "--subject-color": card.color }}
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
              <FaUserGraduate className="subject-cover-icon" />
            </div>

            <div className="subject-card-body">
              <div className="subject-card-header">
                <h3>{card.title}</h3>
                <span className="subject-id">
                  {card.studentsCount}{" "}
                  {card.studentsCount === 1 ? "student" : "students"}
                </span>
              </div>
              <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.45 }}>
                View enrolled students, grades, and homeworks.
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default DirectorStudents;
