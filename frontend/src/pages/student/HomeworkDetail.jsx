import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaBook,
  FaCalendarAlt,
  FaClock,
  FaCommentDots,
  FaExternalLinkAlt,
  FaFilePdf,
  FaLock,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import { useUI } from "../../context/UIContext.jsx";
import {
  DeleteTaskSubmission,
  GetTaskSubmissions,
  GetTasks,
  UploadTaskSubmission,
} from "../../services/StudentService.js";
import { API_BASE_URL } from "../../services/api.js";

import "../../styles/homeworkDetail.css";

function HomeworkDetail() {
  const { id } = useParams();
  const { user: authUser } = useAuth();
  const { showToast, confirmAction } = useUI();

  const [task, setTask] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [nowMs] = useState(() => Date.now());
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const [tasksRes, subsRes] = await Promise.all([
          GetTasks(),
          GetTaskSubmissions(),
        ]);
        const data = (tasksRes.data || []).find(
          (item) => item.id === Number(id)
        );
        setTask(data || null);

        if (authUser?.id) {
          const existingSub = (subsRes.data || []).find(
            (sub) =>
              sub.taskId === Number(id) && sub.studentId === authUser.id
          );
          setSubmission(existingSub || null);
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [id, authUser]);

  const isGraded =
    submission?.grade !== null && submission?.grade !== undefined;

  const handleUploadPdf = async () => {
    setErrorMessage("");
    setStatusMessage("");

    if (isGraded) {
      setErrorMessage(
        "This assignment has already been graded and cannot be modified."
      );
      return;
    }

    if (!selectedFile) {
      setErrorMessage("Please select a PDF file.");
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setErrorMessage("Only PDF files are allowed.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("taskId", String(id));
      formData.append("studentId", String(authUser.id));

      const res = await UploadTaskSubmission(formData, submission?.id || null);
      setSubmission(res.data);
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setStatusMessage("Assignment submitted! Your PDF was uploaded successfully.");
      showToast("Assignment submitted successfully!");
    } catch (error) {
      console.error("Error uploading assignment PDF:", error);
      setErrorMessage(error.message || "Error uploading PDF.");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteSubmission = async () => {
    if (!submission?.id || isGraded) return;
    const confirmed = await confirmAction(
      "Are you sure you want to withdraw and delete your submission?"
    );
    if (!confirmed) return;

    setUploading(true);
    setErrorMessage("");
    setStatusMessage("");
    try {
      await DeleteTaskSubmission(submission.id);
      setSubmission(null);
      setStatusMessage("Submission withdrawn.");
      showToast("Submission deleted.");
    } catch (error) {
      console.error("Error deleting submission:", error);
      setErrorMessage(error.message || "Error deleting submission.");
    } finally {
      setUploading(false);
    }
  };

  /* =========================================================
     DERIVED ASSIGNMENT DATA
     ========================================================= */
  const dueDateObj = task?.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDateObj ? dueDateObj.getTime() < nowMs : false;

  const getTimeRemaining = () => {
    if (!dueDateObj) return "No deadline";
    const diffDays = Math.ceil(
      (dueDateObj.getTime() - nowMs) / (1000 * 60 * 60 * 24)
    );
    if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`;
    if (diffDays === 0) return "Due today";
    return `${diffDays}d left`;
  };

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
    status: isOverdue ? "Overdue" : "Pending",
    timeRemaining: getTimeRemaining(),
  };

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
              <span className="homework-detail-kicker">Assignment</span>
              <h2 id="homework-detail-title">{taskModel.title}</h2>
            </div>
          </div>

          <div className="homework-detail-meta">
            <span className="homework-meta-pill">
              <FaBook /> {taskModel.subject}
            </span>
            <span className="homework-meta-pill">
              <FaCalendarAlt /> Due: {taskModel.dueDate}
            </span>
            <span className="homework-meta-pill">
              <FaClock /> {taskModel.timeRemaining}
            </span>
          </div>
        </div>
      </div>

      {/* ==================== DESCRIPTION & SUBMISSION ==================== */}
      {loading ? (
        <div className="ui-loading-state">
          <span className="ui-spinner" />
          <span>Loading assignment...</span>
        </div>
      ) : !task ? (
        <div className="homework-detail-card">
          <div className="homework-detail-section">
            <h3>Assignment Not Found</h3>
            <p>This assignment may have been removed or does not exist.</p>
          </div>
        </div>
      ) : (
      <div className="homework-detail-card">
        <div className="homework-detail-section">
          <h3>Description</h3>
          <p>{taskModel.description}</p>
          {task?.fileUrl && (
            <div className="teacher-submission-file-box" style={{ marginTop: "6px" }}>
              <div>
                <strong>
                  <FaFilePdf style={{ color: "#dc2626", marginRight: "6px" }} />
                  Assignment Reference Material
                </strong>
                <p>PDF attached by your teacher</p>
              </div>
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
                Open PDF <FaExternalLinkAlt size={12} />
              </a>
            </div>
          )}
        </div>

        <div className="homework-detail-divider" />

        <div className="homework-detail-section">
          <h3>Your Submission</h3>
          {(submission?.grade !== null && submission?.grade !== undefined) ||
          submission?.feedback ? (
            <div className="hw-feedback-card">
              <div className="hw-feedback-header">
                <span className="hw-feedback-title">
                  <FaCommentDots style={{ color: "#2563eb" }} />
                  Evaluation &amp; Teacher Feedback
                </span>
                {submission?.grade !== null &&
                  submission?.grade !== undefined && (
                    <span
                      className={`hw-grade-badge ${
                        Number(submission.grade) >= 70
                          ? "is-passing"
                          : "is-risk"
                      }`}
                    >
                      Grade: {submission.grade} / 100
                    </span>
                  )}
              </div>
              {submission?.feedback && (
                <div className="hw-feedback-body">{submission.feedback}</div>
              )}
            </div>
          ) : null}

          {submission?.fileUrl && (
            <div className="teacher-submission-file-box">
              <div>
                <strong>
                  <FaFilePdf style={{ color: "#2563eb", marginRight: "6px" }} />
                  Submitted PDF
                </strong>
                <p>
                  {submission.submittedAt
                    ? `Uploaded on ${new Date(
                        submission.submittedAt
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}`
                    : "Uploaded successfully"}
                </p>
              </div>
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
                Open PDF <FaExternalLinkAlt size={12} />
              </a>
              {!isGraded && (
                <button
                  type="button"
                  className="director-danger-btn"
                  disabled={uploading}
                  onClick={handleDeleteSubmission}
                >
                  Withdraw
                </button>
              )}
            </div>
          )}
          {statusMessage && (
            <div className="hw-alert is-success">{statusMessage}</div>
          )}
          {errorMessage && (
            <div className="hw-alert is-error">{errorMessage}</div>
          )}
          {isGraded ? (
            <div className="hw-locked-notice">
              <FaLock />
              <span>
                This assignment has already been graded and can no longer be
                modified.
              </span>
            </div>
          ) : (
            <div className="homework-submission-box">
              <div className="homework-submission-input-group">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="36" height="36" rx="10" fill="#e2e8f0" />
                  <path
                    d="M18 24V13M18 13L13.5 17.5M18 13L22.5 17.5"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  className="homework-file-input"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                />
              </div>
              <button
                type="button"
                className="homework-submit-btn"
                disabled={uploading}
                onClick={handleUploadPdf}
              >
                {uploading ? "Uploading..." : "Submit Assignment"}
              </button>
            </div>
          )}
        </div>
      </div>
      )}
    </>
  );
}

export default HomeworkDetail;
