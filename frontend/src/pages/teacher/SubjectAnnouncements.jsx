import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBullhorn } from "react-icons/fa";
import {
  CreateAnnouncement,
  GetSubjects,
} from "../../services/TeacherService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function TeacherSubjectAnnouncements() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();

  const [subject, setSubject] = useState(null);
  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    message: "",
  });

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubject = async () => {
      try {
        const res = await GetSubjects(id);
        setSubject(res.data);
      } catch (error) {
        console.error("Error fetching announcements:", error);
      }
    };

    fetchSubject();
  }, [id]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    if (!announcementForm.title || !announcementForm.message) return;

    try {
      const res = await CreateAnnouncement({
        subjectId: Number(id),
        title: announcementForm.title,
        message: announcementForm.message,
      });
      setSubject((prev) => ({
        ...prev,
        announcements: [res.data, ...(prev?.announcements || [])],
      }));
      setAnnouncementForm({ title: "", message: "" });
    } catch (error) {
      console.error("Error creating announcement:", error);
    }
  };

  const announcements = subject?.announcements || [];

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
              {subject?.subjectName
                ? `${subject.subjectName} · Announcements`
                : "Announcements"}
            </h2>
          </div>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== POST ANNOUNCEMENT ==================== */}
      <div className="subject-info-card">
        <h3>Post Announcement</h3>
        <form
          className="teacher-inline-form"
          onSubmit={handleCreateAnnouncement}
        >
          <div className="teacher-form-field">
            <label>Title</label>
            <input
              type="text"
              placeholder="e.g. Midterm Exam Reminder"
              value={announcementForm.title}
              onChange={(e) =>
                setAnnouncementForm((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
              required
            />
          </div>

          <div className="teacher-form-field">
            <label>Message</label>
            <textarea
              rows="3"
              placeholder="Write an update for your students..."
              value={announcementForm.message}
              onChange={(e) =>
                setAnnouncementForm((prev) => ({
                  ...prev,
                  message: e.target.value,
                }))
              }
              required
            />
          </div>

          <button type="submit" className="subject-open-btn">
            Post Announcement
          </button>
        </form>
      </div>

      {/* ==================== ANNOUNCEMENTS LIST ==================== */}
      <div className="subject-info-card">
        <h3>Recent Announcements</h3>

        {announcements.length > 0 ? (
          <div className="teacher-announcement-feed">
            {announcements.map((item, index) => (
              <div
                key={item.id ?? index}
                className="teacher-announcement-card"
              >
                <div className="teacher-announcement-top">
                  <strong>{item.title}</strong>
                  {item.createdAt && (
                    <span className="teacher-announcement-date">
                      {new Date(item.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>
                <p>{item.message}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="subject-empty-state">
            No announcements posted for this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default TeacherSubjectAnnouncements;
