import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaBookOpen, FaFilePdf } from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  CreateStudentSubject,
  DeleteStudentSubject,
  GetDirectorData,
  GetStudentData,
  GetSubjects,
} from "../../services/DirectorService.js";
import { exportGradeReportPdf } from "../../utils/exportPdf.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";
import "../../styles/subjects.css";

function DirectorStudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { showToast, confirmAction } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [student, setStudent] = useState(null);
  const [majorId, setMajorId] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("all");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id || !authUser?.id) return;

    const fetchStudentDetail = async () => {
      try {
        const [dirRes, studRes, subsRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetStudentData(id),
          GetSubjects(),
        ]);

        setMajorId(dirRes.data?.majorId ?? null);
        setStudent(studRes.data);
        setSubjects(subsRes.data || []);
      } catch (error) {
        console.error("Error fetching student detail:", error);
      }
    };

    fetchStudentDetail();
  }, [id, authUser]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleEnrollSubject = async (e) => {
    e.preventDefault();
    if (!selectedSubjectId) return;

    try {
      const res = await CreateStudentSubject({
        studentId: Number(id),
        subjectId: Number(selectedSubjectId),
        period: "2026-1",
      });
      setStudent((prev) => ({
        ...prev,
        studentSubjects: [...(prev?.studentSubjects || []), res.data],
      }));
      setSelectedSubjectId("");
      showToast("Student enrolled in subject.");
    } catch (error) {
      console.error("Error enrolling student:", error);
      showToast(error.message || "Error enrolling student.", "error");
    }
  };

  const handleUnenrollSubject = async (e, enrollmentId) => {
    e.stopPropagation();
    const confirmed = await confirmAction(
      "Remove this subject from the student's enrollment?"
    );
    if (!confirmed) return;

    try {
      await DeleteStudentSubject(enrollmentId);
      setStudent((prev) => ({
        ...prev,
        studentSubjects: (prev?.studentSubjects || []).filter(
          (ss) => ss.id !== enrollmentId
        ),
      }));
      showToast("Student unenrolled from subject.");
    } catch (error) {
      console.error("Error unenrolling student:", error);
      showToast(error.message || "Error unenrolling student.", "error");
    }
  };

  const studentName = student?.user
    ? `${student.user.firstName} ${student.user.lastName}`
    : "Student Detail";

  const allEnrollments = student?.studentSubjects || [];
  const enrolledIds = allEnrollments.map((ss) => ss.subjectId);

  const periods = [
    ...new Set(allEnrollments.map((ss) => ss.period).filter(Boolean)),
  ].sort();

  const periodEnrollments = allEnrollments.filter(
    (ss) => selectedPeriod === "all" || ss.period === selectedPeriod
  );

  const subjectCards = periodEnrollments.map((ss) => ({
    enrollmentId: ss.id,
    subjectId: ss.subjectId,
    period: ss.period || "-",
    finalGrade: ss.finalGrade ?? "-",
    name:
      subjects.find((s) => s.id === ss.subjectId)?.subjectName ||
      `Subject #${ss.subjectId}`,
    color: subjects.find((s) => s.id === ss.subjectId)?.color || "#3B82F6",
  }));

  const availableMajorSubjects = subjects.filter(
    (s) =>
      (s.subjectMajors || []).some((sm) => sm.majorId === majorId) &&
      !enrolledIds.includes(s.id)
  );

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER ==================== */}
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">{studentName}</h2>
          </div>
          <p style={{ color: "#cbd5e1" }}>
            {student?.major?.majorName || "Major"} · Semester{" "}
            {student?.semester || "-"}
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== ENROLL IN SUBJECT ==================== */}
      {availableMajorSubjects.length > 0 && (
        <div className="subject-info-card">
          <h3>Enroll in Subject</h3>
          <form
            onSubmit={handleEnrollSubject}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              style={{
                padding: "9px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                minWidth: "240px",
              }}
              required
            >
              <option value="">Select a major subject...</option>
              {availableMajorSubjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.subjectName}
                </option>
              ))}
            </select>
            <button type="submit" className="subject-open-btn">
              Enroll Student
            </button>
          </form>
        </div>
      )}

      {/* ==================== PERIOD / SEMESTER FILTER & REPORT ==================== */}
      <div className="teacher-section-header">
        <div className="subjects-filter-tabs">
          {periods.length > 0 && (
            <>
              <button
                type="button"
                className={`subjects-filter-tab ${
                  selectedPeriod === "all" ? "is-active" : ""
                }`}
                onClick={() => setSelectedPeriod("all")}
              >
                All Periods
              </button>
              {periods.map((period) => (
                <button
                  key={period}
                  type="button"
                  className={`subjects-filter-tab ${
                    selectedPeriod === period ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedPeriod(period)}
                >
                  Period {period}
                </button>
              ))}
            </>
          )}
        </div>

        <button
          type="button"
          className="att-export-btn"
          disabled={periodEnrollments.length === 0}
          onClick={() => {
            const rows = periodEnrollments.map((ss) => ({
              subjectName:
                subjects.find((s) => s.id === ss.subjectId)?.subjectName ||
                `Subject #${ss.subjectId}`,
              partial1: ss.partial1,
              partial2: ss.partial2,
              partial3: ss.partial3,
              finalGrade: ss.finalGrade,
            }));
            exportGradeReportPdf({
              studentName,
              email: student?.user?.email || "",
              major: student?.major?.majorName || "Major",
              semester: student?.semester || "",
              period: selectedPeriod === "all" ? "" : selectedPeriod,
              rows,
            });
          }}
        >
          <FaFilePdf style={{ color: "#dc2626" }} />
          <span>Report Card PDF</span>
        </button>
      </div>

      {/* ==================== SUBJECT CARDS ==================== */}
      <div className="subjects-grid">
        {subjectCards.map((card) => (
          <div
            key={card.enrollmentId}
            className="subject-card"
            onClick={() =>
              navigate(`/director/students/${id}/subjects/${card.subjectId}`)
            }
            style={{ "--subject-color": card.color }}
          >
            <div
              className="subject-card-cover"
              style={{
                background: `linear-gradient(135deg, ${card.color}dd, ${card.color}88)`,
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
                <h3>{card.name}</h3>
                <span className="subject-id">{card.period}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginTop: "6px" }}>
                <span className="subject-card-link">
                  Final: {card.finalGrade}
                </span>
                <button
                  type="button"
                  className="director-danger-btn"
                  onClick={(e) => handleUnenrollSubject(e, card.enrollmentId)}
                >
                  Unenroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default DirectorStudentDetail;
