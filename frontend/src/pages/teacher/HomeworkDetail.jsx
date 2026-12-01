import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import {
  GetStudents,
  GetTaskSubmissions,
  GetTasks,
  UpdateTaskSubmission,
} from "../../services/TeacherService.js";
import { API_BASE_URL } from "../../services/api.js";

import "../../styles/homeworkDetail.css";

function TeacherHomeworkDetail() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();
  const location = useLocation();
  const { showToast } = useUI();
  const submissionId = location.state?.submissionId ?? null;

  const [task, setTask] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [student, setStudent] = useState(null);
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    const fetchSubmissionDetail = async () => {
      setLoading(true);
      try {
        const [tasksRes, submissionsRes, studentsRes] = await Promise.all([
          GetTasks(),
          GetTaskSubmissions(),
          GetStudents(),
        ]);

        const currentTask = (tasksRes.data || []).find(
          (item) => item.id === Number(id)
        );
        const taskSubs = (submissionsRes.data || []).filter(
          (sub) => sub.taskId === Number(id)
        );
        const currentSub = submissionId
          ? taskSubs.find((sub) => sub.id === submissionId)
          : taskSubs[0] || null;
        const currentStudent = currentSub
          ? (studentsRes.data || []).find(
              (st) => st.id === currentSub.studentId
            )
          : null;

        setTask(currentTask || null);
        setSubmission(currentSub || null);
        setStudent(currentStudent || null);
        setGrade(currentSub?.grade ?? "");
        setFeedback(currentSub?.feedback ?? "");
      } catch (error) {
        console.error("Error fetching submission detail:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissionDetail();
  }, [id, submissionId]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleSaveGrade = async () => {
    if (!submission?.id || grade === "" || grade === undefined) return;
    const numericGrade = Number(grade);
    if (Number.isNaN(numericGrade) || numericGrade < 0 || numericGrade > 100) {
      showToast("Grade must be between 0 and 100.", "error");
      return;
    }

    setSaving(true);
    try {
      const res = await UpdateTaskSubmission(submission.id, {
        grade: numericGrade,
        feedback: feedback.trim(),
        status: true,
      });
      setSubmission((prev) => ({ ...prev, ...res.data }));
      showToast("Grade and feedback saved.");
    } catch (error) {
      console.error("Error grading submission:", error);
      showToast(error.message || "Error saving grade.", "error");
    } finally {
      setSaving(false);
    }
  };

  const dueDateObj = task?.dueDate ? new Date(task.dueDate) : null;

  const taskModel = {
    title: task?.taskName || "Assignment",
    description: task?.description || "No description provided.",
    dueDate: dueDateObj
      ? dueDateObj.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "No due date",
    subject: task?.subject?.subjectName || "Course Assignment",
    color: task?.subject?.color,
    studentName: student?.user
      ? `${student.user.firstName} ${student.user.lastName}`
      : submission
      ? `Student #${submission.studentId}`
      : "-",
  };

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== HOMEWORK DETAIL BANNER ==================== */}
      <div
        className="homework-detail-banner"
        style={
          taskModel.color
            ? { borderLeft: `6px solid ${taskModel.color}` }
            : undefined
        }
      >
        <div className="homework-detail-banner-info">
          <div className="homework-detail-heading">
            <div>
              <span className="homework-detail-kicker">Student Submission</span>
              <h2 id="homework-detail-title">{taskModel.title}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== 2-COLUMN DETAIL LAYOUT ==================== */}
      {loading ? (
        <div className="ui-loading-state">
          <span className="ui-spinner" />
          <span>Loading submission details...</span>
        </div>
      ) : (
      <div className="teacher-detail-grid">
        {/* Left Card: Assignment Info */}
        <div className="homework-detail-card">
          <div className="homework-detail-section">
            <h3>Assignment Details</h3>
            <p>{taskModel.description}</p>
          </div>

          <div className="homework-detail-divider" />

          <div className="teacher-detail-meta-list">
            <div className="teacher-detail-meta-row">
              <span>Student</span>
              <strong>{taskModel.studentName}</strong>
            </div>
            <div className="teacher-detail-meta-row">
              <span>Subject</span>
              <strong>{taskModel.subject}</strong>
            </div>
            <div className="teacher-detail-meta-row">
              <span>Due Date</span>
              <strong>{taskModel.dueDate}</strong>
            </div>
            <div className="teacher-detail-meta-row">
              <span>Status</span>
              <strong>
                {submission?.grade !== null && submission?.grade !== undefined
                  ? `Graded (${submission.grade})`
                  : submission?.status
                  ? "Submitted"
                  : "Pending"}
              </strong>
            </div>
            {task?.fileUrl && (
              <div className="teacher-detail-meta-row">
                <span>Reference PDF</span>
                <a
                  href={
                    task.fileUrl.startsWith("http")
                      ? task.fileUrl
                      : `${API_BASE_URL}${task.fileUrl}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="teacher-file-link"
                >
                  Open PDF <FaExternalLinkAlt />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Card: Submission & Grading */}
        <div className="homework-detail-card">
          <div className="homework-detail-section">
            <h3>Submission & Grading</h3>

            {submission ? (
              <>
                <div className="teacher-submission-file-box">
                  <div>
                    <strong>Attached File</strong>
                    <p>
                      {submission.submittedAt
                        ? `Submitted on ${new Date(
                            submission.submittedAt
                          ).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}`
                        : "Pending upload"}
                    </p>
                  </div>

                  {submission.fileUrl && (
                    <a
                      href={
                        submission.fileUrl.startsWith("http")
                          ? submission.fileUrl
                          : `${API_BASE_URL}${submission.fileUrl}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="teacher-file-link"
                    >
                      Open file <FaExternalLinkAlt />
                    </a>
                  )}
                </div>

                <div className="homework-detail-divider" />

                <div className="teacher-grade-form">
                  <label htmlFor="teacher-grade-input">Grade</label>
                  <input
                    id="teacher-grade-input"
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    placeholder="0 - 100"
                    className="teacher-grade-input"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                  />

                  <label htmlFor="teacher-feedback-input" style={{ marginTop: "8px" }}>
                    Teacher Feedback
                  </label>
                  <textarea
                    id="teacher-feedback-input"
                    rows="4"
                    className="teacher-feedback-textarea"
                    placeholder="Write constructive feedback for the student..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />

                  <button
                    type="button"
                    className="homework-submit-btn"
                    style={{ alignSelf: "flex-start", marginTop: "6px" }}
                    disabled={saving}
                    onClick={handleSaveGrade}
                  >
                    {saving ? "Saving..." : "Save Grade & Feedback"}
                  </button>
                </div>
              </>
            ) : (
              <p>No submission found for this student.</p>
            )}
          </div>
        </div>
      </div>
      )}
    </>
  );
}

export default TeacherHomeworkDetail;
