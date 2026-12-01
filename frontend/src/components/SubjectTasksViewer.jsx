import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BannerSvg from "./BannerSvg.jsx";
import "../styles/subjectDetail.css";

function SubjectTasksViewer({ getSubject, getTaskSubmissions }) {
  const { id } = useParams();

  const [subject, setSubject] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [nowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!id) return;

    const fetchSubjectTasks = async () => {
      try {
        const [subRes, subsRes] = await Promise.all([
          getSubject(id),
          getTaskSubmissions(),
        ]);

        setSubject(subRes.data);
        setSubmissions(subsRes.data || []);
      } catch (err) {
        console.error("Error fetching subject tasks:", err);
      }
    };

    fetchSubjectTasks();
  }, [id, getSubject, getTaskSubmissions]);

  const enrolledCount = (subject?.studentSubjects || []).length;

  const tasks = (subject?.tasks || []).map((task) => {
    const taskSubs = submissions.filter((s) => s.taskId === task.id);
    const submittedCount = taskSubs.filter((s) => s.status).length;
    const isPastDue = task.dueDate
      ? new Date(task.dueDate).getTime() < nowMs
      : false;

    return {
      ...task,
      submittedCount,
      totalSubs: enrolledCount || taskSubs.length,
      isPastDue,
    };
  });

  return (
    <>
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
              {subject?.subjectName || "Subject"} · Tasks
            </h2>
          </div>
          <p className="director-banner-subtitle">
            Assignments created by teachers for this course
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="subject-table-container">
        {tasks.length > 0 ? (
          <table className="subject-table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Submissions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div className="subject-task-title">{task.taskName}</div>
                    {task.description && (
                      <div className="teacher-student-meta">
                        {task.description}
                      </div>
                    )}
                  </td>
                  <td className="subject-task-date">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "No due date"}
                  </td>
                  <td>
                    <span
                      className={`teacher-status-pill ${
                        task.isPastDue ? "is-risk" : "is-passing"
                      }`}
                    >
                      {task.isPastDue ? "Past Due" : "Upcoming"}
                    </span>
                  </td>
                  <td>
                    {task.submittedCount} / {task.totalSubs} submitted
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="subject-empty-state">
            No tasks created by teachers for this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default SubjectTasksViewer;
