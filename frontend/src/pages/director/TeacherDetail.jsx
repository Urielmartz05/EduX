import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  CreateTeacherSubject,
  DeleteTeacherSubject,
  GetDirectorData,
  GetSubjects,
  GetTasks,
  GetTeacherData,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function DirectorTeacherDetail() {
  const { id } = useParams();
  const { user: authUser } = useAuth();
  const { showToast, confirmAction } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [teacher, setTeacher] = useState(null);
  const [majorId, setMajorId] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState("");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id || !authUser?.id) return;

    const fetchTeacherDetail = async () => {
      try {
        const [dirRes, teachRes, subsRes, tasksRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetTeacherData(id),
          GetSubjects(),
          GetTasks(),
        ]);

        setMajorId(dirRes.data?.majorId ?? null);
        setTeacher(teachRes.data);
        setSubjects(subsRes.data || []);
        setTasks(tasksRes.data || []);
      } catch (error) {
        console.error("Error fetching teacher detail:", error);
      }
    };

    fetchTeacherDetail();
  }, [id, authUser]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleAssignSubject = async (e) => {
    e.preventDefault();
    if (!selectedSubjectId) return;

    try {
      const res = await CreateTeacherSubject({
        teacherId: Number(id),
        subjectId: Number(selectedSubjectId),
      });
      setTeacher((prev) => ({
        ...prev,
        teacherSubjects: [...(prev?.teacherSubjects || []), res.data],
      }));
      setSelectedSubjectId("");
      showToast("Subject assigned to teacher.");
    } catch (error) {
      console.error("Error assigning subject to teacher:", error);
      showToast(error.message || "Error assigning subject.", "error");
    }
  };

  const handleUnassignSubject = async (subjectId) => {
    const link = (teacher?.teacherSubjects || []).find(
      (ts) => ts.subjectId === subjectId
    );
    if (!link?.id) return;

    const confirmed = await confirmAction(
      "Unassign this subject from the teacher?"
    );
    if (!confirmed) return;

    try {
      await DeleteTeacherSubject(link.id);
      setTeacher((prev) => ({
        ...prev,
        teacherSubjects: (prev?.teacherSubjects || []).filter(
          (ts) => ts.id !== link.id
        ),
      }));
      showToast("Subject unassigned from teacher.");
    } catch (error) {
      console.error("Error unassigning subject:", error);
      showToast(error.message || "Error unassigning subject.", "error");
    }
  };

  const teacherName = teacher?.user
    ? `${teacher.user.firstName} ${teacher.user.lastName}`
    : "Teacher Detail";

  const assignedSubjectIds = (teacher?.teacherSubjects || []).map(
    (ts) => ts.subjectId
  );

  const majorSubjects = subjects.filter((s) =>
    (s.subjectMajors || []).some((sm) => sm.majorId === majorId)
  );
  const assignedSubjects = majorSubjects.filter((s) =>
    assignedSubjectIds.includes(s.id)
  );
  const availableSubjects = majorSubjects.filter(
    (s) => !assignedSubjectIds.includes(s.id)
  );

  const majorAssignedIds = assignedSubjects.map((s) => s.id);
  const teacherTasks = tasks.filter((t) =>
    majorAssignedIds.includes(t.subjectId)
  );

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER ==================== */}
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">{teacherName}</h2>
          </div>
          <p style={{ color: "#cbd5e1" }}>Faculty Profile · Managed Courses</p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== ASSIGN SUBJECT ==================== */}
      {availableSubjects.length > 0 && (
        <div className="subject-info-card">
          <h3>Assign Subject to Teacher</h3>
          <form
            onSubmit={handleAssignSubject}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              style={{
                padding: "9px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                minWidth: "240px",
              }}
              required
            >
              <option value="">Select a major subject...</option>
              {availableSubjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.subjectName}
                </option>
              ))}
            </select>
            <button type="submit" className="subject-open-btn">
              Assign Subject
            </button>
          </form>
        </div>
      )}

      {/* ==================== ASSIGNED SUBJECTS TABLE ==================== */}
      <div className="subject-assignments-section">
        <h3>Assigned Subjects</h3>
        <div className="subject-table-container">
          <table className="subject-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Description</th>
                <th>Schedules</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {assignedSubjects.map((sub) => (
                <tr key={sub.id}>
                  <td className="subject-task-title">{sub.subjectName}</td>
                  <td>{sub.description || "-"}</td>
                  <td>
                    {(sub.schedules || [])
                      .map(
                        (sc) =>
                          `${sc.dayOfWeek} ${sc.startTime?.slice(0, 5)}-${sc.finishTime?.slice(0, 5)}`
                      )
                      .join(", ") || "-"}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="director-danger-btn"
                      onClick={() => handleUnassignSubject(sub.id)}
                    >
                      Unassign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================== PUBLISHED TASKS TABLE ==================== */}
      <div className="subject-assignments-section">
        <h3>Published Tasks</h3>
        <div className="subject-table-container">
          <table className="subject-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Subject</th>
                <th>Due Date</th>
              </tr>
            </thead>
            <tbody>
              {teacherTasks.map((task) => (
                <tr key={task.id}>
                  <td className="subject-task-title">{task.taskName}</td>
                  <td>
                    {subjects.find((s) => s.id === task.subjectId)?.subjectName ||
                      "-"}
                  </td>
                  <td className="subject-task-date">
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default DirectorTeacherDetail;
