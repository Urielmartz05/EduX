import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBook, FaCalendarAlt, FaClock } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import { useUI } from "../../context/UIContext.jsx";
import {
  GetTaskSubmissions,
  GetTasks,
  UploadTaskSubmission,
} from "../../services/StudentService.js";
import { API_BASE_URL } from "../../services/api.js";

import "../../styles/homeworkDetail.css";

function HomeworkDetail() {
  const { id } = useParams();
  const { user: authUser } = useAuth();
  const { showToast } = useUI();

  const [task, setTask] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [nowMs] = useState(() => Date.now());
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchTasks = async () => {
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
      }
    };

    fetchTasks();
  }, [id, authUser]);

  const handleUploadPdf = async () => {
    setErrorMessage("");
    setStatusMessage("");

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
      <div className="homework-detail-card">
        <div className="homework-detail-section">
          <h3>Description</h3>
          <p>{taskModel.description}</p>
          {task?.fileUrl && (
            <p style={{ marginTop: "8px", fontSize: "0.9rem" }}>
              Attachment:{" "}
              <a
                href={
                  task.fileUrl.startsWith("http")
                    ? task.fileUrl
                    : `${API_BASE_URL}${task.fileUrl}`
                }
                target="_blank"
                rel="noreferrer"
                style={{ color: "#2563eb", fontWeight: 600 }}
              >
                Open Assignment PDF
              </a>
            </p>
          )}
        </div>

        <div className="homework-detail-divider" />

        <div className="homework-detail-section">
          <h3>Your Submission</h3>
          {(submission?.grade !== null && submission?.grade !== undefined) ||
          submission?.feedback ? (
            <div
              style={{
                marginBottom: "14px",
                padding: "14px 16px",
                borderRadius: "10px",
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {submission?.grade !== null && submission?.grade !== undefined && (
                <div>
                  <strong>Grade: </strong>
                  <span>{submission.grade} / 100</span>
                </div>
              )}
              {submission?.feedback && (
                <div>
                  <strong>Teacher Feedback:</strong>
                  <p style={{ marginTop: "4px", color: "#475569" }}>
                    {submission.feedback}
                  </p>
                </div>
              )}
            </div>
          ) : null}

          {submission?.fileUrl && (
            <p style={{ marginBottom: "10px", fontSize: "0.9rem" }}>
              Uploaded file:{" "}
              <a
                href={
                  submission.fileUrl.startsWith("http")
                    ? submission.fileUrl
                    : `${API_BASE_URL}${submission.fileUrl}`
                }
                target="_blank"
                rel="noreferrer"
                style={{ color: "#2563eb", fontWeight: 600 }}
              >
                Open PDF
              </a>
            </p>
          )}
          {statusMessage && (
            <div
              style={{
                padding: "10px 14px",
                marginBottom: "12px",
                borderRadius: "10px",
                backgroundColor: "#dcfce7",
                border: "1px solid #86efac",
                color: "#166534",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              {statusMessage}
            </div>
          )}
          {errorMessage && (
            <p style={{ color: "#b91c1c", fontSize: "0.88rem", marginBottom: "8px", fontWeight: 600 }}>
              {errorMessage}
            </p>
          )}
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
        </div>
      </div>
    </>
  );
}

export default HomeworkDetail;
