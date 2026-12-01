import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaBullhorn, FaClipboardCheck, FaTasks } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetAttendances,
  GetSubjects,
  GetTaskSubmissions,
} from "../../services/StudentService.js";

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
  const [attendances, setAttendances] = useState([]);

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

    const fetchStudentData = async () => {
      try {
        const [submissionsRes, attendancesRes] = await Promise.all([
          GetTaskSubmissions(),
          GetAttendances(`studentId=${authUser.id}&subjectId=${id}`),
        ]);
        const filteredSubmissions = (submissionsRes.data || []).filter(
          (submission) => submission.studentId === authUser.id
        );
        setTaskSubmissions(filteredSubmissions);
        setAttendances(attendancesRes.data || []);
      } catch (error) {
        console.error("Error fetching student subject data:", error);
      }
    };

    fetchStudentData();
  }, [id, authUser?.id]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const totalSessions = attendances.length;
  const presentCount = attendances.filter((a) => a.status === "present").length;
  const lateCount = attendances.filter((a) => a.status === "late").length;
  const absentCount = attendances.filter((a) => a.status === "absent").length;
  const attendedSessions = presentCount + lateCount;
  const attendanceRate =
    totalSessions > 0 ? Math.round((attendedSessions / totalSessions) * 100) : null;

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
            {attendanceRate !== null && (
              <span className="subject-meta-pill">
                <FaClipboardCheck /> Attendance: {attendanceRate}%
              </span>
            )}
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
          {(subject?.teacherSubjects || []).length > 0 && (
            <div
              style={{
                marginTop: "6px",
                paddingTop: "12px",
                borderTop: "1px solid #f1f5f9",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <strong style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Teacher
              </strong>
              {(subject.teacherSubjects || []).map((ts) => {
                const teacherUser = ts.teacher?.user;
                const fullName = teacherUser
                  ? `${teacherUser.firstName} ${teacherUser.lastName}`
                  : `Teacher #${ts.teacherId}`;
                const initials =
                  `${teacherUser?.firstName?.[0] || ""}${
                    teacherUser?.lastName?.[0] || ""
                  }`.toUpperCase() || "T";

                return (
                  <div key={ts.id} className="teacher-student-cell">
                    <span className="teacher-student-avatar">{initials}</span>
                    <div>
                      <div className="subject-task-title">{fullName}</div>
                      {teacherUser?.email && (
                        <div className="teacher-student-meta">
                          {teacherUser.email}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div
            style={{
              marginTop: "6px",
              paddingTop: "12px",
              borderTop: "1px solid #f1f5f9",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <strong style={{ fontSize: "0.85rem", color: "#64748b" }}>
              Attendance
            </strong>
            {totalSessions > 0 ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "0.9rem",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    color:
                      attendanceRate >= 80
                        ? "#15803d"
                        : attendanceRate >= 60
                        ? "#b45309"
                        : "#b91c1c",
                  }}
                >
                  {attendanceRate}% ({attendedSessions}/{totalSessions} sessions)
                </span>
                <span style={{ color: "#64748b", fontSize: "0.82rem" }}>
                  Present: {presentCount} · Late: {lateCount} · Absent: {absentCount}
                </span>
              </div>
            ) : (
              <span style={{ color: "#64748b", fontSize: "0.86rem" }}>
                No attendance records yet.
              </span>
            )}
          </div>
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

      {/* ==================== THEMATIC BLOCKS ==================== */}
      {(subject?.thematicBlocks || []).length > 0 && (
        <div className="subject-info-card">
          <div className="teacher-section-header">
            <h3>Thematic Blocks</h3>
            <span className="teacher-section-badge">
              {subject.thematicBlocks.length}{" "}
              {subject.thematicBlocks.length === 1 ? "unit" : "units"}
            </span>
          </div>
          <div className="blocks-list">
            {[...(subject.thematicBlocks || [])]
              .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))
              .map((block) => (
                <div key={block.id} className="block-item-card">
                  <div className="block-item-header">
                    <div className="block-item-title-group">
                      <span
                        className="block-unit-badge"
                        style={
                          subjectData.color
                            ? { backgroundColor: subjectData.color }
                            : undefined
                        }
                      >
                        Unit {block.orderIndex}
                      </span>
                      <span className="block-item-title">{block.title}</span>
                    </div>
                  </div>
                  {block.description && (
                    <p className="block-item-description">
                      {block.description}
                    </p>
                  )}
                  {(subject.tasks || []).filter(
                    (t) => t.thematicBlockId === block.id
                  ).length > 0 && (
                    <div
                      style={{
                        marginTop: "6px",
                        paddingTop: "8px",
                        borderTop: "1px solid #e2e8f0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      {(subject.tasks || [])
                        .filter((t) => t.thematicBlockId === block.id)
                        .map((task) => (
                          <div
                            key={task.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              fontSize: "0.86rem",
                              padding: "6px 10px",
                              borderRadius: "8px",
                              backgroundColor: "#ffffff",
                              border: "1px solid #e2e8f0",
                            }}
                          >
                            <strong>{task.taskName}</strong>
                            <span style={{ color: "#64748b" }}>
                              {task.dueDate
                                ? new Date(task.dueDate).toLocaleDateString(
                                    "en-US",
                                    { month: "short", day: "numeric" }
                                  )
                                : "No due date"}
                            </span>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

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
