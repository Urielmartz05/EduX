import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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

  const [subject, setSubject] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [gradesDraft, setGradesDraft] = useState({});
  const [savingId, setSavingId] = useState(null);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubjectStudents = async () => {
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
      }
    };

    fetchSubjectStudents();
  }, [id]);

  /* =========================================================
     3. HANDLERS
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
    } catch (error) {
      console.error("Error saving grades:", error);
    } finally {
      setSavingId(null);
    }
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
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== ENROLLED STUDENTS TABLE ==================== */}
      <div className="subject-assignments-section">
        <div className="teacher-section-header">
          <h3>Enrolled Students</h3>
          <button
            type="button"
            className="block-secondary-btn"
            onClick={() => {
              const rows = enrollments.map((enrollment) => {
                const student = students.find(
                  (s) => s.id === enrollment.studentId
                );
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
            }}
          >
            Export CSV
          </button>
        </div>

        {enrollments.length > 0 ? (
          <div className="subject-table-container">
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
                {enrollments.map((enrollment) => {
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
          </div>
        ) : (
          <div className="subject-empty-state">
            No students enrolled in this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default TeacherSubjectStudents;
