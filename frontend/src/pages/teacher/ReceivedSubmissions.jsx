import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import BannerSvg from "../../components/BannerSvg.jsx";
import {
  GetStudents,
  GetSubjects,
  GetTaskSubmissions,
  GetTasks,
  GetTeacherData,
} from "../../services/TeacherService.js";
import "../../styles/homework.css";

function TeacherReceivedSubmissions() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialSubjectId = location.state?.subjectId ?? null;
  const initialTaskId = location.state?.taskId ?? null;

  /* =========================================================
     1. CONTEXT & STATE
     ========================================================= */
  const { user: authUser } = useAuth();
  const [teacherData, setTeacherData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [taskSubmissions, setTaskSubmissions] = useState([]);
  const [students, setStudents] = useState([]);

  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId);
  const [selectedTaskId, setSelectedTaskId] = useState(initialTaskId);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchTeacherData = async () => {
      try {
        const res = await GetTeacherData(authUser.id);
        setTeacherData(res.data);
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      }
    };

    fetchTeacherData();
  }, [authUser]);

  useEffect(() => {
    if (!teacherData?.teacherSubjects?.length) return;

    const fetchSubmissions = async () => {
      try {
        const subjectIds = teacherData.teacherSubjects.map((ts) => ts.subjectId);
        const [subjectsRes, tasksRes, submissionsRes, studentsRes] =
          await Promise.all([
            Promise.all(subjectIds.map((id) => GetSubjects(id))),
            GetTasks(),
            GetTaskSubmissions(),
            GetStudents(),
          ]);

        const teacherTasks = (tasksRes.data || []).filter((task) =>
          subjectIds.includes(task.subjectId)
        );
        const teacherTaskIds = teacherTasks.map((task) => task.id);

        setSubjects(subjectsRes.map((res) => res.data));
        setTasks(teacherTasks);
        if (initialSubjectId) {
          const firstTask = teacherTasks.find(
            (t) => t.subjectId === initialSubjectId
          );
          setSelectedTaskId(initialTaskId ?? firstTask?.id ?? null);
        }
        setTaskSubmissions(
          (submissionsRes.data || []).filter((sub) =>
            teacherTaskIds.includes(sub.taskId)
          )
        );
        setStudents(studentsRes.data || []);
      } catch (error) {
        console.error("Error fetching received submissions:", error);
      }
    };

    fetchSubmissions();
  }, [teacherData, initialSubjectId, initialTaskId]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const submissionsList = taskSubmissions.map((sub) => ({
    id: sub.id,
    taskId: sub.taskId,
    subjectId: tasks.find((t) => t.id === sub.taskId)?.subjectId,
    studentName: students.find((st) => st.id === sub.studentId)?.user
      ? `${students.find((st) => st.id === sub.studentId).user.firstName} ${
          students.find((st) => st.id === sub.studentId).user.lastName
        }`
      : `Student #${sub.studentId}`,
    status:
      sub.grade !== null && sub.grade !== undefined
        ? "Graded"
        : sub.status
        ? "Submitted"
        : "Pending",
    isGraded: sub.grade !== null && sub.grade !== undefined,
    grade: sub.grade,
  }));

  const subjectCards = subjects.map((subject) => ({
    id: subject.id,
    name: subject.subjectName,
    description:
      subject.description || "Course assignments and student submissions.",
    color: subject.color || "#3B82F6",
    tasksCount: tasks.filter((t) => t.subjectId === subject.id).length,
    totalSubs: submissionsList.filter((s) => s.subjectId === subject.id).length,
    pendingSubs: submissionsList.filter(
      (s) => s.subjectId === subject.id && !s.isGraded
    ).length,
  }));

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);
  const subjectTasks = tasks.filter((t) => t.subjectId === selectedSubjectId);
  const selectedTask = subjectTasks.find((t) => t.id === selectedTaskId);
  const filteredSubmissions = submissionsList.filter(
    (item) => item.taskId === selectedTaskId
  );

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER SECTION ==================== */}
      <div
        className="homework-banner"
        style={
          selectedSubject?.color
            ? { borderLeft: `6px solid ${selectedSubject.color}` }
            : undefined
        }
      >
        <div className="homework-banner-data">
          <h2 id="homework-title">
            {selectedSubject
              ? selectedSubject.subjectName
              : "Received Submissions"}
          </h2>
          <p>
            Select a subject and an assignment to review student submissions.
          </p>
        </div>

        <BannerSvg variant="homework" className="homework-banner-svg" />
      </div>

      {/* ==================== SUBJECT CARDS ==================== */}
      {!selectedSubjectId && (
        <div className="homework-subject-grid">
          {subjectCards.map((sub) => (
            <div
              key={sub.id}
              className="homework-subject-card"
              onClick={() => {
                const firstTask = tasks.find((t) => t.subjectId === sub.id);
                setSelectedSubjectId(sub.id);
                setSelectedTaskId(firstTask?.id ?? null);
              }}
            >
              <div
                className="homework-subject-cover"
                style={{
                  background: `linear-gradient(135deg, ${sub.color}dd, ${sub.color}88)`,
                }}
              >
                <svg
                  className="homework-subject-pattern"
                  viewBox="0 0 320 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle
                    cx="275"
                    cy="24"
                    r="44"
                    fill="rgba(255,255,255,0.14)"
                  />
                  <circle
                    cx="40"
                    cy="96"
                    r="34"
                    fill="rgba(255,255,255,0.1)"
                  />
                </svg>
                <FaBookOpen className="homework-subject-cover-icon" />
              </div>

              <div className="homework-subject-body">
                <div className="homework-subject-top">
                  <h3>{sub.name}</h3>
                </div>

                <p className="homework-subject-desc">{sub.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== SPLIT VIEW: TASKS & STUDENTS ==================== */}
      {selectedSubjectId && (
        <div className="homework-split-layout">
          {/* Tasks list */}
          <div className="homework-split-sidebar">
            <div className="homework-split-sidebar-header">
              <h3>Assignments</h3>
              <button
                type="button"
                className="block-secondary-btn"
                onClick={() => {
                  setSelectedSubjectId(null);
                  setSelectedTaskId(null);
                }}
              >
                All Subjects
              </button>
            </div>

            <div className="homework-split-task-list">
              {subjectTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  className={`homework-split-task-item ${
                    selectedTaskId === task.id ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedTaskId(task.id)}
                >
                  <span className="homework-split-task-title">
                    {task.taskName}
                  </span>
                  <span className="homework-split-task-date">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "No due date"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Students table */}
          <div className="homework-split-main">
            <div className="homework-split-main-header">
              <h3>{selectedTask?.taskName || "Select an assignment"}</h3>
            </div>

            {filteredSubmissions.length > 0 ? (
              <table className="homework-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Status</th>
                    <th>Grade</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubmissions.map((item) => (
                    <tr key={item.id}>
                      <td className="homework-task-title">
                        {item.studentName}
                      </td>
                      <td>
                        <span
                          className={`homework-status-pill ${
                            item.isGraded ? "is-graded" : "is-pending"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        {item.grade !== null && item.grade !== undefined
                          ? item.grade
                          : "-"}
                      </td>
                      <td className="homework-action-cell">
                        <button
                          type="button"
                          className="homework-open-btn"
                          onClick={() =>
                            navigate(`/teacher/homework/${item.taskId}`, {
                              state: { submissionId: item.id },
                            })
                          }
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="homework-empty-state">
                <p>No submissions for this assignment.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default TeacherReceivedSubmissions;
