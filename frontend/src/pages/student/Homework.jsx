import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetStudentData,
  GetTaskSubmissions,
  GetTasks,
} from "../../services/StudentService.js";
import Calendar from "../../components/Calendar.jsx";
import "../../styles/homework.css";

function Homework() {
  const navigate = useNavigate();

  /* =========================================================
     1. CALENDAR CONFIGURATION
     ========================================================= */
  const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const hours = [
    "07:00 AM",
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
  ];

  /* =========================================================
     2. CONTEXT & STATE
     ========================================================= */
  const { user: authUser } = useAuth();
  const [studentData, setStudentData] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [nowMs] = useState(() => Date.now());

  /* =========================================================
     3. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchStudentData = async () => {
      try {
        const res = await GetStudentData(authUser.id);
        setStudentData(res.data);
      } catch (error) {
        console.error("Error fetching student data:", error);
      }
    };

    fetchStudentData();
  }, [authUser]);

  useEffect(() => {
    const fetchPendingHomework = async () => {
      if (!studentData?.id) return;

      try {
        const subjectIds =
          studentData?.studentSubjects?.map((ss) => ss.subjectId) || [];
        const [res, subsRes] = await Promise.all([
          GetTasks(),
          GetTaskSubmissions(),
        ]);
        const enrolledTasks = (res.data || []).filter((task) =>
          subjectIds.includes(task.subjectId)
        );
        setTasks(enrolledTasks);
        setSubmissions(
          (subsRes.data || []).filter((s) => s.studentId === studentData.id)
        );
      } catch (error) {
        console.error("Error fetching pending homework:", error);
      }
    };

    fetchPendingHomework();
  }, [studentData]);

  /* =========================================================
     4. DERIVED DATA
     ========================================================= */
  const homework = tasks.map((task) => {
    const sub = submissions.find((s) => s.taskId === task.id);
    const isOverdue = task?.dueDate
      ? new Date(task.dueDate).getTime() < nowMs
      : false;
    const statusLabel =
      sub?.grade !== null && sub?.grade !== undefined
        ? `Graded (${sub.grade})`
        : sub?.status
        ? "Submitted"
        : isOverdue
        ? "Overdue"
        : "Pending";

    return {
      id: task?.id,
      subject: task?.subject?.subjectName,
      title: task?.taskName,
      dueDate: task?.dueDate,
      statusLabel,
      day: task?.dueDate
        ? new Date(task.dueDate).toLocaleDateString("en-US", { weekday: "long" })
        : "Monday",
      startTime: task?.dueDate
        ? `${String(new Date(task.dueDate).getHours()).padStart(2, "0")}:00:00`
        : "07:00:00",
      finishTime: task?.dueDate
        ? `${String(new Date(task.dueDate).getHours() + 1).padStart(2, "0")}:00:00`
        : "08:00:00",
      color: task?.subject?.color || "#3B82F6",
    };
  });

  /* =========================================================
     5. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER SECTION ==================== */}
      <div className="homework-banner">
        <div className="homework-banner-data">
          <h2 id="homework-title">Homework</h2>
          <p>Keep track of your pending assignments and due dates.</p>
        </div>

        <svg
          className="homework-banner-svg"
          viewBox="0 0 180 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="140" cy="30" r="24" fill="rgba(52, 211, 153, 0.14)" />
          <rect
            x="40"
            y="16"
            width="92"
            height="78"
            rx="10"
            fill="rgba(255, 255, 255, 0.08)"
            stroke="rgba(255, 255, 255, 0.22)"
          />
          <path
            d="M54 40L60 46L70 34"
            stroke="#34d399"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="78" y="38" width="40" height="6" rx="3" fill="#e2e8f0" />
          <path
            d="M54 62L60 68L70 56"
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="78"
            y="60"
            width="32"
            height="6"
            rx="3"
            fill="rgba(203, 213, 225, 0.55)"
          />
        </svg>
      </div>

      {/* ==================== HOMEWORK TABLE ==================== */}
      <div className="homework-table-container">
        {homework.length > 0 ? (
          <table className="homework-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Subject</th>
                <th>Due Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {homework.map((task, index) => (
                <tr key={index}>
                  <td className="homework-task-title">{task.title}</td>
                  <td>
                    <span className="homework-subject-cell">
                      {task.subject}
                    </span>
                  </td>
                  <td className="homework-due-date">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <span className="homework-status">{task.statusLabel}</span>
                  </td>
                  <td className="homework-action-cell">
                    <button
                      type="button"
                      className="homework-open-btn"
                      onClick={() => navigate(`/homework/${task.id}`)}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="homework-empty-state">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="24" cy="24" r="22" fill="#f1f5f9" />
              <path
                d="M17 24L22 29L32 19"
                stroke="#64748b"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p>No pending homework right now.</p>
          </div>
        )}
      </div>

      {/* ==================== HOMEWORK CALENDAR ==================== */}
      <details className="homework-details">
        <summary>Weekly Calendar</summary>
        <div className="homework-calendar-wrapper">
          <Calendar days={days} hours={hours} events={homework} showTime={false} />
        </div>
      </details>
    </>
  );
}

export default Homework;
