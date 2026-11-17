import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBook, FaCalendarAlt, FaClock } from "react-icons/fa";
import { GetTasks } from "../../services/StudentService.js";

import "../../styles/homeworkDetail.css";

function HomeworkDetail() {
  const { id } = useParams();

  const [task, setTask] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await GetTasks();
        const data = (response.data || []).find(
          (item) => item.id === Number(id)
        );
        setTask(data || null);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, [id]);

  /* =========================================================
     DERIVED ASSIGNMENT DATA
     ========================================================= */
  const dueDateObj = task?.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDateObj ? dueDateObj < new Date() : false;

  const getTimeRemaining = () => {
    if (!dueDateObj) return "No deadline";
    const diffDays = Math.ceil(
      (dueDateObj.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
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
            <span
              className={`homework-detail-badge ${
                isOverdue ? "is-overdue" : "is-pending"
              }`}
            >
              {taskModel.status}
            </span>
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
        </div>

        <div className="homework-detail-divider" />

        <div className="homework-detail-section">
          <h3>Your Submission</h3>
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
              <input type="file" className="homework-file-input" />
            </div>
            <button type="button" className="homework-submit-btn">
              Submit Assignment
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default HomeworkDetail;
