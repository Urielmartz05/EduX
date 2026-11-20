import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetSubjects, UpdateSubject } from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function DirectorSubjectSettings() {
  const { id } = useParams();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [subject, setSubject] = useState(null);
  const [courseForm, setCourseForm] = useState({
    subjectName: "",
    description: "",
    color: "#3B82F6",
  });
  const [savingCourse, setSavingCourse] = useState(false);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubject = async () => {
      try {
        const res = await GetSubjects(id);
        setSubject(res.data);
        setCourseForm({
          subjectName: res.data?.subjectName || "",
          description: res.data?.description || "",
          color: res.data?.color || "#3B82F6",
        });
      } catch (error) {
        console.error("Error fetching subject settings:", error);
      }
    };

    fetchSubject();
  }, [id]);

  /* =========================================================
     3. HANDLERS
     ========================================================= */
  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    if (!courseForm.subjectName) return;

    setSavingCourse(true);
    try {
      const res = await UpdateSubject(id, courseForm);
      setSubject((prev) => ({ ...prev, ...res.data }));
    } catch (error) {
      console.error("Error updating course:", error);
    } finally {
      setSavingCourse(false);
    }
  };

  /* =========================================================
     4. RENDER
     ========================================================= */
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
              {subject?.subjectName || "Subject"} · Settings
            </h2>
          </div>
          <p className="director-banner-subtitle">
            Update course name, theme color, and description
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="subject-info-card">
        <h3>Course Settings</h3>
        <form className="teacher-inline-form" onSubmit={handleUpdateCourse}>
          <div className="director-form-row">
            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Subject Name</label>
              <input
                type="text"
                value={courseForm.subjectName}
                onChange={(e) =>
                  setCourseForm((prev) => ({
                    ...prev,
                    subjectName: e.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="teacher-form-field">
              <label>Theme Color</label>
              <input
                type="color"
                className="director-color-input"
                value={courseForm.color}
                onChange={(e) =>
                  setCourseForm((prev) => ({ ...prev, color: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="teacher-form-field">
            <label>Description</label>
            <textarea
              rows="4"
              value={courseForm.description}
              onChange={(e) =>
                setCourseForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
            />
          </div>

          <button
            type="submit"
            className="subject-open-btn"
            disabled={savingCourse}
          >
            {savingCourse ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </>
  );
}

export default DirectorSubjectSettings;
