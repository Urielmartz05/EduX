import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateAnnouncement,
  DeleteAnnouncement,
  GetSubjects,
  UpdateAnnouncement,
} from "../../services/TeacherService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function TeacherSubjectAnnouncements() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();
  const { showToast, confirmAction } = useUI();

  const [subject, setSubject] = useState(null);
  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    message: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", message: "" });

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
    if (!announcementForm.title.trim() || !announcementForm.message.trim()) return;

    try {
      const res = await CreateAnnouncement({
        subjectId: Number(id),
        title: announcementForm.title.trim(),
        message: announcementForm.message.trim(),
      });
      setSubject((prev) => ({
        ...prev,
        announcements: [res.data, ...(prev?.announcements || [])],
      }));
      setAnnouncementForm({ title: "", message: "" });
      showToast("Announcement posted.");
    } catch (error) {
      console.error("Error creating announcement:", error);
      showToast(error.message || "Error posting announcement.", "error");
    }
  };

  const handleSaveEdit = async (e, announcementId) => {
    e.preventDefault();
    if (!editForm.title.trim() || !editForm.message.trim()) return;

    try {
      const res = await UpdateAnnouncement(announcementId, {
        title: editForm.title.trim(),
        message: editForm.message.trim(),
      });
      setSubject((prev) => ({
        ...prev,
        announcements: (prev?.announcements || []).map((a) =>
          a.id === announcementId ? res.data : a
        ),
      }));
      setEditingId(null);
      showToast("Announcement updated.");
    } catch (error) {
      console.error("Error updating announcement:", error);
      showToast(error.message || "Error updating announcement.", "error");
    }
  };

  const handleDeleteAnnouncement = async (announcementId) => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this announcement?"
    );
    if (!confirmed) return;

    try {
      await DeleteAnnouncement(announcementId);
      setSubject((prev) => ({
        ...prev,
        announcements: (prev?.announcements || []).filter(
          (a) => a.id !== announcementId
        ),
      }));
      showToast("Announcement deleted.");
    } catch (error) {
      console.error("Error deleting announcement:", error);
      showToast(error.message || "Error deleting announcement.", "error");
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
                {editingId === item.id ? (
                  <form
                    className="teacher-inline-form"
                    onSubmit={(e) => handleSaveEdit(e, item.id)}
                  >
                    <div className="teacher-form-field">
                      <label>Title</label>
                      <input
                        type="text"
                        value={editForm.title}
                        onChange={(e) =>
                          setEditForm((prev) => ({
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
                        value={editForm.message}
                        onChange={(e) =>
                          setEditForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="block-item-actions">
                      <button type="submit" className="subject-open-btn">
                        Save
                      </button>
                      <button
                        type="button"
                        className="block-secondary-btn"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="teacher-announcement-top">
                      <strong>{item.title}</strong>
                      <div className="block-item-actions">
                        {item.createdAt && (
                          <span className="teacher-announcement-date">
                            {new Date(item.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </span>
                        )}
                        <button
                          type="button"
                          className="block-secondary-btn"
                          onClick={() => {
                            setEditingId(item.id);
                            setEditForm({
                              title: item.title || "",
                              message: item.message || "",
                            });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="director-danger-btn"
                          onClick={() => handleDeleteAnnouncement(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p>{item.message}</p>
                  </>
                )}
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
