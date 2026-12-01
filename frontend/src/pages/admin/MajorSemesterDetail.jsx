import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaBookOpen, FaCalendarAlt, FaUserGraduate } from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateSubject,
  CreateSubjectMajor,
  DeleteSubjectMajor,
  GetMajor,
  GetStudents,
  GetSubjectMajors,
  GetSubjects,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";
import "../../styles/subjectDetail.css";

function AdminMajorSemesterDetail() {
  const { id, semester } = useParams();
  const navigate = useNavigate();
  const { confirmAction, showToast } = useUI();
  const semesterNum = Number(semester);

  /* =========================================================
     1. STATE
     ========================================================= */
  const [major, setMajor] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [subjectMajors, setSubjectMajors] = useState([]);
  const [students, setStudents] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  const [subjectForm, setSubjectForm] = useState({
    subjectName: "",
    description: "",
    color: "#3B82F6",
  });

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  const loadSemesterData = useCallback(async () => {
    try {
      const [mRes, sRes, smRes, stRes] = await Promise.all([
        GetMajor(id),
        GetSubjects(),
        GetSubjectMajors(),
        GetStudents(),
      ]);

      setMajor(mRes.data);
      setSubjects(sRes.data || []);
      setSubjectMajors(
        (smRes.data || []).filter(
          (sm) =>
            sm.majorId === Number(id) && (sm.semester || 1) === semesterNum
        )
      );
      setStudents(
        (stRes.data || []).filter(
          (st) => st.majorId === Number(id) && st.semester === semesterNum
        )
      );
    } catch (err) {
      console.error("Error fetching major semester data:", err);
    }
  }, [id, semesterNum]);

  useEffect(() => {
    if (!id || !semester) return;
    let active = true;

    const init = async () => {
      if (active) {
        await loadSemesterData();
      }
    };

    init();
    return () => {
      active = false;
    };
  }, [id, semester, loadSemesterData]);

  /* =========================================================
     3. HANDLERS
     ========================================================= */
  const handleCreateSubject = async (e) => {
    e.preventDefault();
    if (!subjectForm.subjectName.trim()) return;
    setErrorMsg("");

    try {
      const subRes = await CreateSubject({
        subjectName: subjectForm.subjectName.trim(),
        description: subjectForm.description.trim(),
        color: subjectForm.color,
      });
      const smRes = await CreateSubjectMajor({
        majorId: Number(id),
        subjectId: subRes.data.id,
        semester: semesterNum,
      });

      setSubjects((prev) => [...prev, subRes.data]);
      setSubjectMajors((prev) => [...prev, smRes.data]);
      setSubjectForm({
        subjectName: "",
        description: "",
        color: "#3B82F6",
      });
      showToast("Subject created.");
    } catch (err) {
      console.error("Error creating subject:", err);
      setErrorMsg(err.message || "Error creating subject");
    }
  };

  const handleDeleteSemester = async () => {
    setErrorMsg("");
    if (students.length > 0) {
      const msg = `Cannot delete Semester ${semesterNum} while ${students.length} ${
        students.length === 1 ? "student is" : "students are"
      } assigned to it.`;
      setErrorMsg(msg);
      showToast(msg, "error");
      return;
    }

    const confirmed = await confirmAction(
      `Are you sure you want to delete Semester ${semesterNum}? This will unlink all subjects from this semester.`
    );
    if (!confirmed) return;

    try {
      await Promise.all(
        subjectMajors.map((sm) => DeleteSubjectMajor(sm.id))
      );
      showToast(`Semester ${semesterNum} deleted.`);
      navigate(`/admin/majors/${id}`);
    } catch (err) {
      console.error("Error deleting semester:", err);
      setErrorMsg(err.message || "Error deleting semester.");
      showToast(err.message || "Error deleting semester.", "error");
    }
  };

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {major?.majorName || "Major"} · Semester {semesterNum}
            </h2>
          </div>
          <p className="director-banner-subtitle">
            Manage subjects and view students in Semester {semesterNum}
          </p>
        </div>
        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {errorMsg && (
        <div className="subject-info-card">
          <p style={{ color: "#b91c1c", fontSize: "0.9rem", fontWeight: 600 }}>
            {errorMsg}
          </p>
        </div>
      )}

      {/* ==================== CREATE SUBJECT IN SEMESTER ==================== */}
      <div className="subject-info-card">
        <h3>Create Subject in Semester {semesterNum}</h3>
        <form className="teacher-inline-form" onSubmit={handleCreateSubject}>
          <div className="director-form-row">
            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Subject Name</label>
              <input
                type="text"
                placeholder="e.g. Data Structures"
                value={subjectForm.subjectName}
                onChange={(e) =>
                  setSubjectForm((prev) => ({
                    ...prev,
                    subjectName: e.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="teacher-form-field">
              <label>Color</label>
              <input
                type="color"
                className="director-color-input"
                value={subjectForm.color}
                onChange={(e) =>
                  setSubjectForm((prev) => ({ ...prev, color: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="teacher-form-field">
            <label>Description</label>
            <textarea
              rows="2"
              placeholder="Short course overview..."
              value={subjectForm.description}
              onChange={(e) =>
                setSubjectForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
            />
          </div>

          <button type="submit" className="subject-open-btn">
            Create Subject
          </button>
        </form>
      </div>

      {/* ==================== SUBJECTS IN SEMESTER ==================== */}
      <div className="subject-assignments-section">
        <h3>Subjects</h3>
        {subjectMajors.length > 0 ? (
          <div className="subjects-grid">
            {subjectMajors.map((sm) => {
              const sub = subjects.find((s) => s.id === sm.subjectId);
              const color = sub?.color || "#3B82F6";

              return (
                <div
                  key={sm.id}
                  className="subject-card"
                  onClick={() => navigate(`/admin/subjects/${sm.subjectId}`)}
                  style={{ "--subject-color": color }}
                >
                  <div
                    className="subject-card-cover"
                    style={{
                      background: `linear-gradient(135deg, ${color}dd, ${color}88)`,
                    }}
                  >
                    <svg
                      className="subject-card-pattern"
                      viewBox="0 0 320 110"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="275"
                        cy="24"
                        r="44"
                        fill="rgba(255,255,255,0.14)"
                      />
                      <circle
                        cx="40"
                        cy="96"
                        r="34"
                        fill="rgba(255,255,255,0.1)"
                      />
                    </svg>
                    <FaBookOpen className="subject-cover-icon" />
                  </div>

                  <div className="subject-card-body">
                    <div className="subject-card-header">
                      <h3>{sub?.subjectName || `Subject #${sm.subjectId}`}</h3>
                    </div>

                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "#64748b",
                        lineHeight: 1.45,
                      }}
                    >
                      {sub?.description || "No description provided."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="subject-empty-state">
            No subjects registered for Semester {semesterNum} yet.
          </div>
        )}
      </div>

      {/* ==================== STUDENTS & SCHEDULES ACCESS CARDS ==================== */}
      <div className="teacher-section-cards">
        <div
          className="teacher-section-card"
          onClick={() =>
            navigate(`/admin/majors/${id}/semesters/${semesterNum}/students`)
          }
        >
          <span
            className="teacher-section-card-icon"
            style={{ color: "#10b981" }}
          >
            <FaUserGraduate />
          </span>
          <div className="teacher-section-card-body">
            <h3>Students in Semester {semesterNum}</h3>
            <p>
              View all students enrolled in this semester and manage their
              accounts.
            </p>
          </div>
          <div className="teacher-section-card-footer">
            <span>
              {students.length}{" "}
              {students.length === 1 ? "student" : "students"}
            </span>
            <span>Open</span>
          </div>
        </div>

        <div
          className="teacher-section-card"
          onClick={() =>
            navigate(`/admin/majors/${id}/semesters/${semesterNum}/schedules`)
          }
        >
          <span
            className="teacher-section-card-icon"
            style={{ color: "#3b82f6" }}
          >
            <FaCalendarAlt />
          </span>
          <div className="teacher-section-card-body">
            <h3>Schedules in Semester {semesterNum}</h3>
            <p>
              Create and manage weekly class schedules for Semester{" "}
              {semesterNum}.
            </p>
          </div>
          <div className="teacher-section-card-footer">
            <span>Schedule panel</span>
            <span>Open</span>
          </div>
        </div>
      </div>

      {/* ==================== DELETE SEMESTER ==================== */}
      <div className="subject-info-card">
        <div className="teacher-section-header">
          <div>
            <h3>Delete Semester {semesterNum}</h3>
            <p className="teacher-student-meta">
              Remove all subject links for this semester if no students are
              assigned to it.
            </p>
          </div>
          <button
            type="button"
            className="director-danger-btn"
            onClick={handleDeleteSemester}
          >
            Delete Semester
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminMajorSemesterDetail;
