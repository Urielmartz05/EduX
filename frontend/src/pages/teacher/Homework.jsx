import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import BannerSvg from "../../components/BannerSvg.jsx";
import {
  GetSubjects,
  GetTaskSubmissions,
  GetTasks,
  GetTeacherData,
} from "../../services/TeacherService.js";
import "../../styles/homework.css";

function TeacherHomework() {
  const navigate = useNavigate();

  /* =========================================================
     1. CONTEXT & STATE
     ========================================================= */
  const { user: authUser } = useAuth();
  const [teacherData, setTeacherData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [taskSubmissions, setTaskSubmissions] = useState([]);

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

    const fetchTeacherHomework = async () => {
      try {
        const subjectIds = teacherData.teacherSubjects.map((ts) => ts.subjectId);
        const [subjectsRes, tasksRes, submissionsRes] = await Promise.all([
          Promise.all(subjectIds.map((id) => GetSubjects(id))),
          GetTasks(),
          GetTaskSubmissions(),
        ]);

        const teacherTasks = (tasksRes.data || []).filter((task) =>
          subjectIds.includes(task.subjectId)
        );
        const teacherTaskIds = teacherTasks.map((t) => t.id);

        setSubjects(subjectsRes.map((res) => res.data));
        setTasks(teacherTasks);
        setTaskSubmissions(
          (submissionsRes.data || []).filter((sub) =>
            teacherTaskIds.includes(sub.taskId)
          )
        );
      } catch (error) {
        console.error("Error fetching teacher homework:", error);
      }
    };

    fetchTeacherHomework();
  }, [teacherData]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const subjectCards = subjects.map((subject) => ({
    id: subject.id,
    name: subject.subjectName,
    description:
      subject.description || "Course assignments and student submissions.",
    color: subject.color || "#3B82F6",
    pendingSubs: taskSubmissions.filter(
      (sub) =>
        tasks.find((t) => t.id === sub.taskId)?.subjectId === subject.id &&
        (sub.grade === null || sub.grade === undefined)
    ).length,
  }));

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER SECTION ==================== */}
      <div className="homework-banner">
        <div className="homework-banner-data">
          <h2 id="homework-title">Homework</h2>
          <p>Select a subject to review submissions.</p>
        </div>

        <BannerSvg variant="homework" className="homework-banner-svg" />
      </div>

      {/* ==================== SUBJECT CARDS ==================== */}
      <div className="homework-subject-grid">
        {subjectCards.map((sub) => (
          <div
            key={sub.id}
            className="homework-subject-card"
            onClick={() =>
              navigate("/teacher/homework/submissions", {
                state: { subjectId: sub.id },
              })
            }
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
                <circle cx="40" cy="96" r="34" fill="rgba(255,255,255,0.1)" />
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
    </>
  );
}

export default TeacherHomework;
