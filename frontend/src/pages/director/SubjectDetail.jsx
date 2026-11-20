import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCog, FaLayerGroup, FaTasks, FaUsers } from "react-icons/fa";
import { GetSubjects } from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function DirectorSubjectDetail() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();
  const navigate = useNavigate();

  const [subject, setSubject] = useState(null);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubjectDetail = async () => {
      try {
        const subjectRes = await GetSubjects(id);
        setSubject(subjectRes.data);
      } catch (error) {
        console.error("Error fetching subject detail:", error);
      }
    };

    fetchSubjectDetail();
  }, [id]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const sectionCards = [
    {
      title: "Course Settings",
      description: "Edit the subject name, theme color, and course description.",
      path: `/director/subjects/${id}/settings`,
      icon: <FaCog />,
      color: "#3b82f6",
    },
    {
      title: "Teachers & Students",
      description:
        "Manage assigned teachers and view enrolled students by role.",
      path: `/director/subjects/${id}/members`,
      icon: <FaUsers />,
      color: "#10b981",
    },
    {
      title: "Thematic Blocks",
      description:
        "Define and organize the thematic units of the course.",
      path: `/director/subjects/${id}/blocks`,
      icon: <FaLayerGroup />,
      color: "#8b5cf6",
    },
    {
      title: "Teacher Tasks",
      description:
        "View assignments created by teachers and submission counts.",
      path: `/director/subjects/${id}/tasks`,
      icon: <FaTasks />,
      color: "#f59e0b",
    },
  ];

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== SUBJECT BANNER ==================== */}
      <div
        className="subject-detail-banner"
        style={
          subject?.color
            ? { borderLeft: `6px solid ${subject.color}` }
            : undefined
        }
      >
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {subject?.subjectName || "Subject"}
            </h2>
          </div>
          <p className="director-banner-subtitle">
            {subject?.description || "Course Administration"}
          </p>
          {(subject?.teacherSubjects || []).length > 0 && (
            <div className="director-banner-meta">
              {(subject.teacherSubjects || []).map((ts) => {
                const u = ts.teacher?.user;
                const label = u
                  ? `${u.firstName} ${u.lastName} (${u.email})`
                  : `Teacher #${ts.teacherId}`;
                return (
                  <span key={ts.id} className="director-banner-pill">
                    Teacher: {label}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== SECTION CARDS ==================== */}
      <div className="teacher-section-cards">
        {sectionCards.map((card) => (
          <div
            key={card.title}
            className="teacher-section-card"
            onClick={() => navigate(card.path)}
          >
            <span
              className="teacher-section-card-icon"
              style={{ color: card.color }}
            >
              {card.icon}
            </span>
            <div className="teacher-section-card-body">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default DirectorSubjectDetail;
