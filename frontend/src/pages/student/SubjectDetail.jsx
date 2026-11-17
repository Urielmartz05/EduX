import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaBullhorn, FaTasks } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import { GetSubjects, GetTaskSubmissions } from "../../services/StudentService.js";

import "../../styles/subjectDetail.css";

function SubjectDetail() {
  /* =========================================================
     1. ROUTER, CONTEXT & STATE
     ========================================================= */
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();

  const [subject, setSubject] = useState(null);
  const [taskSubmissions, setTaskSubmissions] = useState([]);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubject = async () => {
      try {
        const response = await GetSubjects(id);
        setSubject(response.data);
        console.log("Fetched subject:", response.data);
      } catch (error) {
        console.error("Error fetching subject:", error);
      }
    };

    fetchSubject();
  }, [id]);

  useEffect(() => {
    if (!id || !authUser?.id) return;

    const getTaskSubmission = async () => {
      try {
        const response = await GetTaskSubmissions();
        const filteredSubmissions = (response.data || []).filter(
          (submission) => submission.studentId === authUser.id
        );
        setTaskSubmissions(filteredSubmissions);
        console.log("Fetched task submissions:", filteredSubmissions);
      } catch (error) {
        console.error("Error fetching task submissions:", error);
      }
    };

    getTaskSubmission();
  }, [id, authUser?.id]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const subjectData = {
    subjectName: subject?.subjectName,
    description: subject?.description,
    color: subject?.color,
    assignments: subject?.tasks || [],
    announcements: subject?.announcements || [],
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
          subjectData.color
            ? { borderLeft: `6px solid ${subjectData.color}` }
            : undefined
        }
      >
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">{subjectData.subjectName}</h2>
          </div>

          <div className="subject-detail-meta">
            <span className="subject-meta-pill">
              <FaTasks /> {subjectData.assignments.length} Assignments
            </span>
            <span className="subject-meta-pill">
              <FaBullhorn /> {subjectData.announcements.length} Announcements
            </span>
          </div>
        </div>

        <svg
          className="subject-detail-banner-svg"
          viewBox="0 0 180 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="145" cy="30" r="32" fill="rgba(96, 165, 250, 0.14)" />
          <circle cx="96" cy="86" r="22" fill="rgba(129, 140, 248, 0.14)" />
          <path
            d="M36 74L72 38L104 64L142 26"
            stroke="rgba(148, 163, 184, 0.45)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="142" cy="26" r="5" fill="#60a5fa" />
        </svg>
      </div>

      {/* ==================== COURSE OVERVIEW & ANNOUNCEMENTS ==================== */}
      <div className="subject-info-grid">
        <div className="subject-info-card">
          <h3>About This Course</h3>
          <p className="subject-description">{subjectData.description}</p>
        </div>

        <div className="subject-info-card">
          <h3>Announcements</h3>
          <div className="subject-announcements-list">
            {subjectData.announcements.map((item, index) => (
              <div key={index} className="subject-announcement-item">
                <div className="subject-announcement-header">
                  <strong>{item.title}</strong>
                </div>
                <p>{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== SUBJECT ASSIGNMENTS TABLE ==================== */}
      <div className="subject-assignments-section">
        <h3>Assignments</h3>

        {subjectData.assignments.length > 0 ? (
          <div className="subject-table-container">
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {subjectData.assignments.map((task, index) => {
                  const submission = taskSubmissions.find(
                    (s) => s.taskId === task.id
                  );
                  const taskStatus =
                    submission?.grade != null
                      ? "Graded"
                      : submission?.status
                      ? "Submitted"
                      : task.dueDate && new Date(task.dueDate) < new Date()
                      ? "Overdue"
                      : "Pending";

                  return (
                    <tr key={task.id ?? index}>
                      <td className="subject-task-title">{task.taskName}</td>
                      <td className="subject-task-date">
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })
                          : "No due date"}
                      </td>
                      <td>
                        <span className="subject-task-status">
                          {taskStatus}
                        </span>
                      </td>
                      <td className="subject-task-action">
                        <button
                          type="button"
                          className="subject-open-btn"
                          onClick={() => navigate(`/homework/${task.id}`)}
                        >
                          Open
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
            No pending assignments for this subject.
          </div>
        )}
      </div>
    </>
  );
}

export default SubjectDetail;
