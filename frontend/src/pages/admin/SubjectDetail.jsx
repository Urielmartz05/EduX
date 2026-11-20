import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCog, FaLayerGroup, FaTasks, FaUsers } from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import { DeleteSubject, GetSubjects } from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function AdminSubjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { confirmAction, showToast } = useUI();

  const [subject, setSubject] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchSubjectDetail = async () => {
      try {
        const res = await GetSubjects(id);
        setSubject(res.data);
      } catch (err) {
        console.error("Error fetching admin subject detail:", err);
      }
    };

    fetchSubjectDetail();
  }, [id]);

  const handleDeleteSubject = async () => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this subject?"
    );
    if (!confirmed) return;
    try {
      await DeleteSubject(id);
      showToast("Subject deleted.");
      navigate("/admin/majors");
    } catch (err) {
      console.error("Error deleting subject:", err);
    }
  };

  const sectionCards = [
    {
      title: "Course Settings",
      description: "Edit the subject name, theme color, and course description.",
      path: `/admin/subjects/${id}/settings`,
      icon: <FaCog />,
      color: "#3b82f6",
    },
    {
      title: "Teachers & Students",
      description:
        "Assign teachers, enroll students, and manage participants by role.",
      path: `/admin/subjects/${id}/members`,
      icon: <FaUsers />,
      color: "#10b981",
    },
    {
      title: "Thematic Blocks",
      description: "Create, edit, and organize the thematic units of the course.",
      path: `/admin/subjects/${id}/blocks`,
      icon: <FaLayerGroup />,
      color: "#8b5cf6",
    },
    {
      title: "Teacher Tasks",
      description: "View assignments created by teachers and submission counts.",
      path: `/admin/subjects/${id}/tasks`,
      icon: <FaTasks />,
      color: "#f59e0b",
    },
  ];

  return (
    <>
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

      {/* ==================== DELETE SUBJECT ==================== */}
      <div className="subject-info-card">
        <div className="teacher-section-header">
          <div>
            <h3>Delete Subject</h3>
            <p className="teacher-student-meta">
              Permanently remove this subject and its course configuration.
            </p>
          </div>
          <button
            type="button"
            className="director-danger-btn"
            onClick={handleDeleteSubject}
          >
            Delete Subject
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminSubjectDetail;
