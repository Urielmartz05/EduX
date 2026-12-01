import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaChartLine,
  FaCheck,
  FaExclamationTriangle,
  FaFileCsv,
  FaSearch,
  FaUsers,
} from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import {
  GetStudentSubjects,
  GetStudents,
  GetSubjects,
  UpdateStudentSubject,
} from "../../services/TeacherService.js";
import { exportToCsv } from "../../utils/exportCsv.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function TeacherSubjectStudents() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();
  const { showToast } = useUI();

  const [subject, setSubject] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [gradesDraft, setGradesDraft] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [savingId, setSavingId] = useState(null);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubjectStudents = async () => {
      setLoading(true);
      try {
        const [subjectRes, enrollmentsRes, studentsRes] = await Promise.all([
          GetSubjects(id),
          GetStudentSubjects(),
          GetStudents(),
        ]);

        const subjectEnrollments = (enrollmentsRes.data || []).filter(
          (ss) => ss.subjectId === Number(id)
        );

        setSubject(subjectRes.data);
        setEnrollments(subjectEnrollments);
        setStudents(studentsRes.data || []);

        const initialDraft = {};
        subjectEnrollments.forEach((ss) => {
          initialDraft[ss.id] = {
            partial1: ss.partial1 ?? "",
            partial2: ss.partial2 ?? "",
            partial3: ss.partial3 ?? "",
            finalGrade: ss.finalGrade ?? "",
          };
        });
        setGradesDraft(initialDraft);
      } catch (error) {
        console.error("Error fetching enrolled students:", error);
        showToast("Could not load enrolled students.", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectStudents();
  }, [id, showToast]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleGradeChange = (enrollmentId, field, value) => {
    setGradesDraft((prev) => ({
      ...prev,
      [enrollmentId]: {
        ...prev[enrollmentId],
        [field]: value,
      },
    }));
  };

  const handleSaveGrades = async (enrollmentId) => {
    const draft = gradesDraft[enrollmentId];
    if (!draft) return;

    const values = [draft.partial1, draft.partial2, draft.partial3, draft.finalGrade];
    for (const val of values) {
      if (val !== "" && val !== null && val !== undefined) {
        const num = Number(val);
        if (Number.isNaN(num) || num < 0 || num > 100) {
          showToast("Grades must be between 0 and 100.", "error");
          return;
        }
      }
    }

    setSavingId(enrollmentId);
    try {
      const res = await UpdateStudentSubject(enrollmentId, {
        partial1: draft.partial1 === "" ? null : Number(draft.partial1),
        partial2: draft.partial2 === "" ? null : Number(draft.partial2),
        partial3: draft.partial3 === "" ? null : Number(draft.partial3),
        finalGrade: draft.finalGrade === "" ? null : Number(draft.finalGrade),
      });
      setEnrollments((prev) =>
        prev.map((item) =>
          item.id === enrollmentId ? { ...item, ...res.data } : item
        )
      );
      showToast("Grades saved successfully.");
    } catch (error) {
      console.error("Error saving grades:", error);
      showToast(error.message || "Error saving grades.", "error");
    } finally {
      setSavingId(null);
    }
  };

  const summary = useMemo(() => {
    let passing = 0;
    let atRisk = 0;
    let gradedSum = 0;
    let gradedCount = 0;

    enrollments.forEach((en) => {
      const draft = gradesDraft[en.id];
      const val =
        draft && draft.finalGrade !== "" && draft.finalGrade !== undefined
          ? Number(draft.finalGrade)
          : null;
      if (val !== null && !Number.isNaN(val)) {
        gradedSum += val;
        gradedCount += 1;
        if (val >= 70) passing += 1;
        else atRisk += 1;
      }
    });

    return {
      total: enrollments.length,
      passing,
      atRisk,
      average: gradedCount > 0 ? (gradedSum / gradedCount).toFixed(1) : "—",
    };
  }, [enrollments, gradesDraft]);

  const filteredEnrollments = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return enrollments;
    return enrollments.filter((en) => {
      const st = students.find((s) => s.id === en.studentId);
      const name = st?.user
        ? `${st.user.firstName} ${st.user.lastName}`.toLowerCase()
        : `student #${en.studentId}`;
      const email = (st?.user?.email || "").toLowerCase();
      return name.includes(query) || email.includes(query);
    });
  }, [enrollments, students, searchTerm]);

  const handleExportCsv = () => {
    const rows = enrollments.map((enrollment) => {
      const student = students.find((s) => s.id === enrollment.studentId);
      const draft = gradesDraft[enrollment.id] || {};
      const studentName = student?.user
        ? `${student.user.firstName} ${student.user.lastName}`
        : `Student #${enrollment.studentId}`;
      return [
        studentName,
        draft.partial1 ?? "",
        draft.partial2 ?? "",
        draft.partial3 ?? "",
        draft.finalGrade ?? "",
      ];
    });
    exportToCsv(
      `${(subject?.subjectName || "subject").replace(/\s+/g, "_")}_grades.csv`,
      ["Student", "Partial 1", "Partial 2", "Partial 3", "Final"],
      rows
    );
  };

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
                ? `${subject.subjectName} · Students`
                : "Enrolled Students"}
            </h2>
          </div>

          <div className="subject-detail-meta">
            <span className="subject-meta-pill">
              <FaUsers /> {summary.total}{" "}
              {summary.total === 1 ? "Student" : "Students"}
            </span>
            <span className="subject-meta-pill">
              <FaChartLine /> Class Avg: {summary.average}
            </span>
          </div>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== KPI SUMMARY ==================== */}
      <div className="att-kpi-grid">
        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Enrolled</div>
            <div className="att-kpi-value">{summary.total}</div>
          </div>
          <span className="att-kpi-icon is-unmarked">
            <FaUsers />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Class Average</div>
            <div className="att-kpi-value">{summary.average}</div>
          </div>
          <span className="att-kpi-icon is-late">
            <FaChartLine />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Passing</div>
            <div className="att-kpi-value">{summary.passing}</div>
          </div>
          <span className="att-kpi-icon is-present">
            <FaCheck />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">At Risk</div>
            <div className="att-kpi-value">{summary.atRisk}</div>
          </div>
          <span className="att-kpi-icon is-absent">
            <FaExclamationTriangle />
          </span>
        </div>
      </div>

      {/* ==================== TOOLBAR ==================== */}
      <div className="att-toolbar">
        <div className="att-toolbar-left">
          <div className="att-search-wrap">
            <FaSearch className="att-search-icon" />
            <input
              type="text"
              className="att-search-input"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="att-toolbar-right">
          <button
            type="button"
            className="att-export-btn"
            disabled={enrollments.length === 0}
            onClick={handleExportCsv}
          >
            <FaFileCsv />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* ==================== ENROLLED STUDENTS TABLE ==================== */}
      {loading ? (
        <div className="ui-loading-state">
          <span className="ui-spinner" />
          <span>Loading enrolled students...</span>
        </div>
      ) : (
        <div className="subject-table-container">
          {filteredEnrollments.length > 0 ? (
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Partial 1</th>
                  <th>Partial 2</th>
                  <th>Partial 3</th>
                  <th>Final</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredEnrollments.map((enrollment) => {
                  const student = students.find(
                    (s) => s.id === enrollment.studentId
                  );
                  const draft = gradesDraft[enrollment.id] || {};
                  const studentName = student?.user
                    ? `${student.user.firstName} ${student.user.lastName}`
                    : `Student #${enrollment.studentId}`;
                  const initials = student?.user
                    ? `${student.user.firstName?.[0] || ""}${
                        student.user.lastName?.[0] || ""
                      }`.toUpperCase()
                    : "ST";
                  const finalNum =
                    draft.finalGrade !== "" && draft.finalGrade !== undefined
                      ? Number(draft.finalGrade)
                      : null;
                  const statusLabel =
                    finalNum === null
                      ? "In Progress"
                      : finalNum >= 70
                      ? "Passing"
                      : "At Risk";
                  const statusClass =
                    finalNum === null
                      ? "is-progress"
                      : finalNum >= 70
                      ? "is-passing"
                      : "is-risk";

                  return (
                    <tr key={enrollment.id}>
                      <td>
                        <div className="teacher-student-cell">
                          <span className="teacher-student-avatar">
                            {initials}
                          </span>
                          <div>
                            <div className="subject-task-title">
                              {studentName}
                            </div>
                            {student?.semester && (
                              <div className="teacher-student-meta">
                                Sem {student.semester}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          className="teacher-grade-input"
                          value={draft.partial1 ?? ""}
                          onChange={(e) =>
                            handleGradeChange(
                              enrollment.id,
                              "partial1",
                              e.target.value
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          className="teacher-grade-input"
                          value={draft.partial2 ?? ""}
                          onChange={(e) =>
                            handleGradeChange(
                              enrollment.id,
                              "partial2",
                              e.target.value
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          className="teacher-grade-input"
                          value={draft.partial3 ?? ""}
                          onChange={(e) =>
                            handleGradeChange(
                              enrollment.id,
                              "partial3",
                              e.target.value
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          className="teacher-grade-input teacher-grade-final"
                          value={draft.finalGrade ?? ""}
                          onChange={(e) =>
                            handleGradeChange(
                              enrollment.id,
                              "finalGrade",
                              e.target.value
                            )
                          }
                        />
                      </td>
                      <td>
                        <span className={`teacher-status-pill ${statusClass}`}>
                          {statusLabel}
                        </span>
                      </td>
                      <td className="subject-task-action">
                        <button
                          type="button"
                          className="subject-open-btn"
                          disabled={savingId === enrollment.id}
                          onClick={() => handleSaveGrades(enrollment.id)}
                        >
                          {savingId === enrollment.id ? "Saving..." : "Save"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="subject-empty-state">
              {enrollments.length === 0
                ? "No students enrolled in this subject yet."
                : "No students match your search."}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default TeacherSubjectStudents;
