import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import {
  GetStudentData,
  GetSubjects,
  GetTaskSubmissions,
  GetTasks,
  UpdateStudentSubject,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function DirectorStudentSubjectDetail() {
  const { id, subjectId } = useParams();
  const { showToast } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [student, setStudent] = useState(null);
  const [subject, setSubject] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [gradesDraft, setGradesDraft] = useState({
    partial1: "",
    partial2: "",
    partial3: "",
    finalGrade: "",
  });
  const [saving, setSaving] = useState(false);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id || !subjectId) return;

    const fetchDetail = async () => {
      try {
        const [studRes, subRes, tasksRes, submsRes] = await Promise.all([
          GetStudentData(id),
          GetSubjects(subjectId),
          GetTasks(),
          GetTaskSubmissions(),
        ]);

        const currentEnrollment = (studRes.data?.studentSubjects || []).find(
          (ss) => ss.subjectId === Number(subjectId)
        );

        setStudent(studRes.data);
        setSubject(subRes.data);
        setEnrollment(currentEnrollment || null);
        setTasks(
          (tasksRes.data || []).filter((t) => t.subjectId === Number(subjectId))
        );
        setSubmissions(
          (submsRes.data || []).filter((s) => s.studentId === Number(id))
        );

        if (currentEnrollment) {
          setGradesDraft({
            partial1: currentEnrollment.partial1 ?? "",
            partial2: currentEnrollment.partial2 ?? "",
            partial3: currentEnrollment.partial3 ?? "",
            finalGrade: currentEnrollment.finalGrade ?? "",
          });
        }
      } catch (error) {
        console.error("Error fetching student subject detail:", error);
      }
    };

    fetchDetail();
  }, [id, subjectId]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleSaveGrades = async () => {
    if (!enrollment?.id) return;

    const values = [
      gradesDraft.partial1,
      gradesDraft.partial2,
      gradesDraft.partial3,
      gradesDraft.finalGrade,
    ];
    for (const val of values) {
      if (val !== "" && val !== null && val !== undefined) {
        const num = Number(val);
        if (Number.isNaN(num) || num < 0 || num > 100) {
          showToast("Grades must be between 0 and 100.", "error");
          return;
        }
      }
    }

    setSaving(true);
    try {
      const res = await UpdateStudentSubject(enrollment.id, {
        partial1:
          gradesDraft.partial1 === "" ? null : Number(gradesDraft.partial1),
        partial2:
          gradesDraft.partial2 === "" ? null : Number(gradesDraft.partial2),
        partial3:
          gradesDraft.partial3 === "" ? null : Number(gradesDraft.partial3),
        finalGrade:
          gradesDraft.finalGrade === "" ? null : Number(gradesDraft.finalGrade),
      });
      setEnrollment((prev) => ({ ...prev, ...res.data }));
      showToast("Grades saved successfully.");
    } catch (error) {
      console.error("Error saving grades:", error);
      showToast(error.message || "Error saving grades.", "error");
    } finally {
      setSaving(false);
    }
  };

  const studentName = student?.user
    ? `${student.user.firstName} ${student.user.lastName}`
    : "Student";

  const homeworksList = tasks.map((task) => ({
    id: task.id,
    title: task.taskName,
    dueDate: task.dueDate
      ? new Date(task.dueDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "-",
    submission: submissions.find((s) => s.taskId === task.id) || null,
  }));

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER ==================== */}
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
          <p style={{ color: "#cbd5e1" }}>
            {studentName} · Period {enrollment?.period || "-"}
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== GRADES TABLE ==================== */}
      {enrollment && (
        <div className="subject-assignments-section">
          <h3>Grades</h3>
          <div className="subject-table-container">
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Partial 1</th>
                  <th>Partial 2</th>
                  <th>Partial 3</th>
                  <th>Final</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      className="teacher-grade-input"
                      value={gradesDraft.partial1}
                      onChange={(e) =>
                        setGradesDraft((prev) => ({
                          ...prev,
                          partial1: e.target.value,
                        }))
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
                      value={gradesDraft.partial2}
                      onChange={(e) =>
                        setGradesDraft((prev) => ({
                          ...prev,
                          partial2: e.target.value,
                        }))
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
                      value={gradesDraft.partial3}
                      onChange={(e) =>
                        setGradesDraft((prev) => ({
                          ...prev,
                          partial3: e.target.value,
                        }))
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
                      value={gradesDraft.finalGrade}
                      onChange={(e) =>
                        setGradesDraft((prev) => ({
                          ...prev,
                          finalGrade: e.target.value,
                        }))
                      }
                    />
                  </td>
                  <td className="subject-task-action">
                    <button
                      type="button"
                      className="subject-open-btn"
                      disabled={saving}
                      onClick={handleSaveGrades}
                    >
                      {saving ? "Saving..." : "Save"}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== HOMEWORKS TABLE ==================== */}
      <div className="subject-assignments-section">
        <h3>Homeworks</h3>
        {homeworksList.length > 0 ? (
          <div className="subject-table-container">
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {homeworksList.map((hw) => (
                  <tr key={hw.id}>
                    <td className="subject-task-title">{hw.title}</td>
                    <td className="subject-task-date">{hw.dueDate}</td>
                    <td>
                      <span
                        className={`teacher-status-pill ${
                          hw.submission?.grade != null
                            ? "is-passing"
                            : hw.submission?.status
                            ? "is-progress"
                            : "is-risk"
                        }`}
                      >
                        {hw.submission?.grade != null
                          ? "Graded"
                          : hw.submission?.status
                          ? "Submitted"
                          : "Pending"}
                      </span>
                    </td>
                    <td>{hw.submission?.grade ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="subject-empty-state">
            No homeworks published for this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default DirectorStudentSubjectDetail;
