import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  CreateSubject,
  CreateSubjectMajor,
  GetDirectorData,
  GetStudentSubjects,
  GetSubjects,
  GetTeachers,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";

function DirectorSemesterSubjects() {
  const { semester } = useParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { showToast } = useUI();
  const semesterNum = Number(semester);

  /* =========================================================
     1. STATE
     ========================================================= */
  const [directorData, setDirectorData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [studentSubjects, setStudentSubjects] = useState([]);
  const [form, setForm] = useState({
    subjectName: "",
    description: "",
    color: "#3B82F6",
  });

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchSemesterSubjects = async () => {
      try {
        const [dirRes, subsRes, teachRes, ssRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetSubjects(),
          GetTeachers(),
          GetStudentSubjects(),
        ]);

        setDirectorData(dirRes.data);
        setSubjects(subsRes.data || []);
        setTeachers(teachRes.data || []);
        setStudentSubjects(ssRes.data || []);
      } catch (error) {
        console.error("Error fetching semester subjects:", error);
      }
    };

    fetchSemesterSubjects();
  }, [authUser]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const majorId = directorData?.majorId;

  const handleCreateSubject = async (e) => {
    e.preventDefault();
    if (!form.subjectName.trim() || !majorId) return;

    try {
      const subRes = await CreateSubject({
        subjectName: form.subjectName.trim(),
        description: form.description.trim(),
        color: form.color,
      });
      const smRes = await CreateSubjectMajor({
        subjectId: subRes.data.id,
        majorId,
        semester: semesterNum,
      });

      const createdSubject = {
        ...subRes.data,
        subjectMajors: [smRes.data],
        teacherSubjects: [],
        tasks: [],
      };
      setSubjects((prev) => [...prev, createdSubject]);
      setForm({
        subjectName: "",
        description: "",
        color: "#3B82F6",
      });
      showToast("Subject created.");
    } catch (error) {
      console.error("Error creating subject:", error);
      showToast(error.message || "Error creating subject.", "error");
    }
  };

  const semesterSubjects = subjects
    .filter((sub) =>
      (sub.subjectMajors || []).some(
        (sm) => sm.majorId === majorId && (sm.semester || 1) === semesterNum
      )
    )
    .map((sub) => {
      const assignedTeacherIds = (sub.teacherSubjects || []).map(
        (ts) => ts.teacherId
      );
      const teacherNames = teachers
        .filter((t) => assignedTeacherIds.includes(t.id))
        .map((t) =>
          t.user ? `${t.user.firstName} ${t.user.lastName}` : `Teacher #${t.id}`
        );

      return {
        id: sub.id,
        name: sub.subjectName,
        color: sub.color || "#3B82F6",
        teachers: teacherNames.join(", ") || "Unassigned",
        studentsCount: studentSubjects.filter((ss) => ss.subjectId === sub.id)
          .length,
        tasksCount: (sub.tasks || []).length,
      };
    });

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">
            {directorData?.major?.majorName || "Major"} · Semester {semesterNum}
          </span>
          <p>Subjects in Semester {semesterNum}</p>
        </div>

        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      <div className="subject-info-card">
        <h3>Create Subject in Semester {semesterNum}</h3>
        <form className="director-inline-bar" onSubmit={handleCreateSubject}>
          <input
            type="text"
            className="director-input director-field-grow"
            placeholder="Subject name"
            value={form.subjectName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, subjectName: e.target.value }))
            }
            required
          />
          <input
            type="text"
            className="director-input director-field-grow"
            placeholder="Short description"
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
          />
          <input
            type="color"
            className="director-color-input"
            value={form.color}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, color: e.target.value }))
            }
            title="Course color"
          />
          <button type="submit" className="teacher-save-btn">
            Create Subject
          </button>
        </form>
      </div>

      {semesterSubjects.length > 0 ? (
        <div className="subjects-grid">
          {semesterSubjects.map((subject) => (
            <div
              key={subject.id}
              className="subject-card"
              onClick={() => navigate(`/director/subjects/${subject.id}`)}
              style={{ "--subject-color": subject.color }}
            >
              <div
                className="subject-card-cover"
                style={{
                  background: `linear-gradient(135deg, ${subject.color}dd, ${subject.color}88)`,
                }}
              >
                <svg
                  className="subject-card-pattern"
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
                <FaBookOpen className="subject-cover-icon" />
              </div>

              <div className="subject-card-body">
                <div className="subject-card-header">
                  <h3>{subject.name}</h3>
                </div>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#64748b",
                    lineHeight: 1.45,
                  }}
                >
                  Teacher: {subject.teachers} · {subject.studentsCount} students
                  · {subject.tasksCount} tasks
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="subject-empty-state">
          No subjects registered for Semester {semesterNum} yet.
        </div>
      )}
    </>
  );
}

export default DirectorSemesterSubjects;
