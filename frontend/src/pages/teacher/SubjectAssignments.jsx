import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateTask,
  DeleteTask,
  GetSubjects,
  UpdateTask,
} from "../../services/TeacherService.js";
import { API_BASE_URL } from "../../services/api.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function TeacherSubjectAssignments() {
  /* =========================================================
     1. ROUTER & STATE
     ========================================================= */
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast, confirmAction } = useUI();
  const fileInputRef = useRef(null);

  const [subject, setSubject] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [taskForm, setTaskForm] = useState({
    taskName: "",
    description: "",
    dueDate: "",
    dueTime: "23:59",
    thematicBlockId: "",
  });

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchSubject = async () => {
      try {
        const res = await GetSubjects(id);
        setSubject(res.data);
      } catch (error) {
        console.error("Error fetching subject assignments:", error);
      }
    };

    fetchSubject();
  }, [id]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskForm.taskName || !taskForm.dueDate) return;

    try {
      const combinedDueDate = new Date(
        `${taskForm.dueDate}T${taskForm.dueTime || "23:59"}:00`
      ).toISOString();

      const formData = new FormData();
      formData.append("subjectId", String(id));
      formData.append("taskName", taskForm.taskName);
      formData.append("description", taskForm.description);
      formData.append("dueDate", combinedDueDate);
      if (taskForm.thematicBlockId) {
        formData.append("thematicBlockId", String(taskForm.thematicBlockId));
      }
      if (selectedFile) {
        formData.append("file", selectedFile);
      }

      const res = editingTaskId
        ? await UpdateTask(editingTaskId, formData)
        : await CreateTask(formData);

      setSubject((prev) => ({
        ...prev,
        tasks: editingTaskId
          ? (prev?.tasks || []).map((t) =>
              t.id === editingTaskId ? res.data : t
            )
          : [...(prev?.tasks || []), res.data],
      }));
      setEditingTaskId(null);
      setTaskForm({
        taskName: "",
        description: "",
        dueDate: "",
        dueTime: "23:59",
        thematicBlockId: "",
      });
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      showToast(
        editingTaskId
          ? "Assignment updated successfully."
          : "Assignment created successfully."
      );
    } catch (error) {
      console.error("Error saving task:", error);
      showToast(error.message || "Error saving assignment.", "error");
    }
  };

  const handleStartEdit = (task) => {
    const dt = task.dueDate ? new Date(task.dueDate) : null;
    const localDate = dt
      ? `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
          dt.getDate()
        ).padStart(2, "0")}`
      : "";
    const localTime = dt
      ? `${String(dt.getHours()).padStart(2, "0")}:${String(
          dt.getMinutes()
        ).padStart(2, "0")}`
      : "23:59";

    setEditingTaskId(task.id);
    setTaskForm({
      taskName: task.taskName || "",
      description: task.description || "",
      dueDate: localDate,
      dueTime: localTime,
      thematicBlockId: task.thematicBlockId ? String(task.thematicBlockId) : "",
    });
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this assignment?"
    );
    if (!confirmed) return;

    try {
      await DeleteTask(taskId);
      setSubject((prev) => ({
        ...prev,
        tasks: (prev?.tasks || []).filter((t) => t.id !== taskId),
      }));
      if (editingTaskId === taskId) {
        setEditingTaskId(null);
      }
      showToast("Assignment deleted.");
    } catch (error) {
      console.error("Error deleting task:", error);
      showToast(error.message || "Error deleting assignment.", "error");
    }
  };

  const now = new Date();
  const assignments = (subject?.tasks || []).map((task) => ({
    ...task,
    isPastDue: task.dueDate ? new Date(task.dueDate) < now : false,
  }));

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== SUBJECT BANNER ==================== */}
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
              {subject?.subjectName
                ? `${subject.subjectName} · Assignments`
                : "Assignments"}
            </h2>
          </div>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== PUBLISH ASSIGNMENT ==================== */}
      <div className="subject-info-card">
        <h3>Publish Assignment</h3>
        <form className="teacher-inline-form" onSubmit={handleCreateTask}>
          <div className="teacher-form-field">
            <label>Title</label>
            <input
              type="text"
              placeholder="e.g. ER Diagram Practice"
              value={taskForm.taskName}
              onChange={(e) =>
                setTaskForm((prev) => ({ ...prev, taskName: e.target.value }))
              }
              required
            />
          </div>

          <div className="teacher-form-field">
            <label>Instructions</label>
            <textarea
              rows="2"
              placeholder="Describe what students need to deliver..."
              value={taskForm.description}
              onChange={(e) =>
                setTaskForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
            />
          </div>

          <div className="director-form-row">
            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Due Date</label>
              <input
                type="date"
                value={taskForm.dueDate}
                onChange={(e) =>
                  setTaskForm((prev) => ({ ...prev, dueDate: e.target.value }))
                }
                required
              />
            </div>

            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Due Time</label>
              <input
                type="time"
                value={taskForm.dueTime}
                onChange={(e) =>
                  setTaskForm((prev) => ({ ...prev, dueTime: e.target.value }))
                }
                required
              />
            </div>

            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Thematic Block</label>
              <select
                className="director-select"
                value={taskForm.thematicBlockId}
                onChange={(e) =>
                  setTaskForm((prev) => ({
                    ...prev,
                    thematicBlockId: e.target.value,
                  }))
                }
              >
                <option value="">No block assigned</option>
                {[...(subject?.thematicBlocks || [])]
                  .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))
                  .map((block) => (
                    <option key={block.id} value={block.id}>
                      Unit {block.orderIndex}: {block.title}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="teacher-form-field">
            <label>Attachment (PDF, optional)</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            />
          </div>

          <div className="block-item-actions">
            <button type="submit" className="subject-open-btn">
              {editingTaskId ? "Save Changes" : "Create Assignment"}
            </button>
            {editingTaskId && (
              <button
                type="button"
                className="block-secondary-btn"
                onClick={() => {
                  setEditingTaskId(null);
                  setTaskForm({
                    taskName: "",
                    description: "",
                    dueDate: "",
                    dueTime: "23:59",
                    thematicBlockId: "",
                  });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ==================== ASSIGNMENTS TABLE ==================== */}
      <div className="subject-assignments-section">
        <h3>Assignments</h3>

        {assignments.length > 0 ? (
          <div className="subject-table-container">
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Assignment</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((task, index) => (
                  <tr key={task.id ?? index}>
                    <td>
                      <div className="subject-task-title">{task.taskName}</div>
                      {task.description && (
                        <div className="teacher-student-meta">
                          {task.description}
                        </div>
                      )}
                      {task.fileUrl && (
                        <div className="teacher-student-meta">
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
                            Open PDF
                          </a>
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
                    <td className="subject-task-action">
                      <div className="director-inline-bar director-inline-end">
                        <button
                          type="button"
                          className="subject-open-btn"
                          onClick={() =>
                            navigate("/teacher/homework/submissions", {
                              state: { subjectId: Number(id), taskId: task.id },
                            })
                          }
                        >
                          Submissions
                        </button>
                        <button
                          type="button"
                          className="block-secondary-btn"
                          onClick={() => handleStartEdit(task)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="director-danger-btn"
                          onClick={() => handleDeleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="subject-empty-state">
            No assignments published for this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default TeacherSubjectAssignments;
