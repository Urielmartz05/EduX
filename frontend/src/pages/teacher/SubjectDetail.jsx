import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaBullhorn, FaClipboardCheck, FaLayerGroup, FaTasks, FaUserGraduate } from "react-icons/fa";
import {
  GetStudentSubjects,
  GetSubjects,
} from "../../services/TeacherService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function TeacherSubjectDetail() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();
  const navigate = useNavigate();

  const [subject, setSubject] = useState(null);
  const [studentsCount, setStudentsCount] = useState(0);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubjectDetail = async () => {
      try {
        const [subjectRes, enrollmentsRes] = await Promise.all([
          GetSubjects(id),
          GetStudentSubjects(),
        ]);

        setSubject(subjectRes.data);
        setStudentsCount(
          (enrollmentsRes.data || []).filter(
            (ss) => ss.subjectId === Number(id)
          ).length
        );
      } catch (error) {
        console.error("Error fetching subject detail:", error);
      }
    };

    fetchSubjectDetail();
  }, [id]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const subjectData = {
    subjectName: subject?.subjectName,
    color: subject?.color,
    assignmentsCount: subject?.tasks?.length || 0,
    announcementsCount: subject?.announcements?.length || 0,
  };

  const sectionCards = [
    {
      title: "Create Assignment",
      description: "Publish new tasks and review student submissions.",
      meta: `${subjectData.assignmentsCount} assignments`,
      path: `/teacher/subjects/${id}/assignments`,
      icon: <FaTasks />,
      color: "#3b82f6",
    },
    {
      title: "Post Announcement",
      description: "Post updates and important notices for the class.",
      meta: `${subjectData.announcementsCount} announcements`,
      path: `/teacher/subjects/${id}/announcements`,
      icon: <FaBullhorn />,
      color: "#10b981",
    },
    {
      title: "Watch Students",
      description: "View the roster and update partial and final grades.",
      meta: `${studentsCount} students`,
      path: `/teacher/subjects/${id}/students`,
      icon: <FaUserGraduate />,
      color: "#8b5cf6",
    },
    {
      title: "Thematic Blocks",
      description: "Create and organize the thematic units of the course.",
      path: `/teacher/subjects/${id}/blocks`,
      icon: <FaLayerGroup />,
      color: "#f59e0b",
    },
    {
      title: "Attendance",
      description: "Take daily attendance and export attendance reports.",
      path: `/teacher/subjects/${id}/attendance`,
      icon: <FaClipboardCheck />,
      color: "#06b6d4",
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
          subjectData.color
            ? { borderLeft: `6px solid ${subjectData.color}` }
            : undefined
        }
      >
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">{subjectData.subjectName}</h2>
          </div>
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

export default TeacherSubjectDetail;
