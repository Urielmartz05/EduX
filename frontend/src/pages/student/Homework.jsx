import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetStudentData,
  GetTaskSubmissions,
  GetTasks,
} from "../../services/StudentService.js";
import "../../styles/homework.css";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toLocalDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function Homework() {
  const navigate = useNavigate();

  /* =========================================================
     1. CONTEXT & STATE
     ========================================================= */
  const { user: authUser } = useAuth();
  const [studentData, setStudentData] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [nowMs] = useState(() => Date.now());
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  /* =========================================================
     2. DATA FETCHING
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
     3. DERIVED DATA
     ========================================================= */
  const homework = useMemo(
    () =>
      tasks.map((task) => {
        const sub = submissions.find((s) => s.taskId === task.id);
        const dueDateObj = task?.dueDate ? new Date(task.dueDate) : null;
        const isOverdue = dueDateObj ? dueDateObj.getTime() < nowMs : false;
        const statusLabel =
          sub?.grade !== null && sub?.grade !== undefined
            ? `Graded (${sub.grade})`
            : sub?.status
            ? "Submitted"
            : isOverdue
            ? "Overdue"
            : "Pending";

        const statusTone =
          sub?.grade !== null && sub?.grade !== undefined
            ? "is-graded"
            : sub?.status
            ? "is-submitted"
            : isOverdue
            ? "is-overdue"
            : "is-pending";

        return {
          id: task?.id,
          subject: task?.subject?.subjectName || "Subject",
          title: task?.taskName || "Assignment",
          dueDate: task?.dueDate,
          dateKey: dueDateObj ? toLocalDateKey(dueDateObj) : null,
          timeLabel: dueDateObj
            ? dueDateObj.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })
            : "",
          statusLabel,
          statusTone,
          color: task?.subject?.color || "#3B82F6",
        };
      }),
    [tasks, submissions, nowMs]
  );

  const tasksByDate = useMemo(() => {
    const map = {};
    homework.forEach((item) => {
      if (!item.dateKey) return;
      if (!map[item.dateKey]) map[item.dateKey] = [];
      map[item.dateKey].push(item);
    });
    return map;
  }, [homework]);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
    const todayKey = toLocalDateKey(new Date());

    const cells = [];
    for (let i = 0; i < totalCells; i += 1) {
      const cellDate = new Date(year, month, 1 - firstDayOfWeek + i);
      const key = toLocalDateKey(cellDate);
      cells.push({
        key,
        dayNumber: cellDate.getDate(),
        isOutside: cellDate.getMonth() !== month,
        isToday: key === todayKey,
        events: tasksByDate[key] || [],
      });
    }
    return cells;
  }, [viewMonth, tasksByDate]);

  const monthLabel = viewMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  /* =========================================================
     4. RENDER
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
                <tr key={task.id ?? index}>
                  <td className="homework-task-title">{task.title}</td>
                  <td>
                    <span className="homework-subject-cell">
                      {task.subject}
                    </span>
                  </td>
                  <td className="homework-due-date">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "-"}
                  </td>
                  <td>
                    <span className={`homework-status ${task.statusTone}`}>
                      {task.statusLabel}
                    </span>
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

      {/* ==================== MONTHLY DUE DATES CALENDAR ==================== */}
      <details className="homework-details" open>
        <summary>Due Dates Calendar</summary>
        <div className="homework-calendar-wrapper">
          <div className="hw-cal-card">
            <div className="hw-cal-header">
              <span className="hw-cal-title">{monthLabel}</span>
              <div className="hw-cal-controls">
                <button
                  type="button"
                  className="hw-cal-btn"
                  aria-label="Previous month"
                  onClick={() =>
                    setViewMonth(
                      (prev) =>
                        new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                    )
                  }
                >
                  <FaChevronLeft size={11} />
                </button>
                <button
                  type="button"
                  className="hw-cal-btn"
                  onClick={() => {
                    const now = new Date();
                    setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
                  }}
                >
                  Today
                </button>
                <button
                  type="button"
                  className="hw-cal-btn"
                  aria-label="Next month"
                  onClick={() =>
                    setViewMonth(
                      (prev) =>
                        new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                    )
                  }
                >
                  <FaChevronRight size={11} />
                </button>
              </div>
            </div>

            <div className="hw-cal-grid-wrap">
              <div className="hw-cal-weekdays">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="hw-cal-weekday">
                    {day}
                  </div>
                ))}
              </div>

              <div className="hw-cal-days">
                {calendarCells.map((cell) => (
                  <div
                    key={cell.key}
                    className={`hw-cal-cell ${
                      cell.isOutside ? "is-outside" : ""
                    } ${cell.isToday ? "is-today" : ""}`}
                  >
                    <span className="hw-cal-day-num">{cell.dayNumber}</span>

                    {cell.events.length > 0 && (
                      <div className="hw-cal-events">
                        {cell.events.map((ev) => (
                          <button
                            key={ev.id}
                            type="button"
                            className="hw-cal-event"
                            style={{
                              backgroundColor: `${ev.color}1c`,
                              borderLeftColor: ev.color,
                            }}
                            onClick={() => navigate(`/homework/${ev.id}`)}
                          >
                            <span className="hw-cal-event-title">
                              {ev.title}
                            </span>
                            <span className="hw-cal-event-meta">
                              {ev.subject}
                              {ev.timeLabel ? ` · ${ev.timeLabel}` : ""}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </details>
    </>
  );
}

export default Homework;
