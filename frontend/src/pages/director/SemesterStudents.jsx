import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetDirectorData,
  GetStudentSubjects,
  GetStudents,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import { exportToCsv } from "../../utils/exportCsv.js";
import "../../styles/subjects.css";

function DirectorSemesterStudents() {
  const { semester } = useParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [directorData, setDirectorData] = useState(null);
  const [students, setStudents] = useState([]);
  const [studentSubjects, setStudentSubjects] = useState([]);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchSemesterStudents = async () => {
      try {
        const [dirRes, studRes, ssRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetStudents(),
          GetStudentSubjects(),
        ]);

        setDirectorData(dirRes.data);
        setStudents(studRes.data || []);
        setStudentSubjects(ssRes.data || []);
      } catch (error) {
        console.error("Error fetching semester students:", error);
      }
    };

    fetchSemesterStudents();
  }, [authUser]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const majorId = directorData?.majorId;

  const semesterStudents = students
    .filter(
      (st) =>
        st.majorId === majorId && Number(st.semester) === Number(semester)
    )
    .map((st) => ({
      id: st.id,
      name: st.user
        ? `${st.user.firstName} ${st.user.lastName}`
        : `Student #${st.id}`,
      subjectsCount: studentSubjects.filter((ss) => ss.studentId === st.id)
        .length,
      average: (() => {
        const grades = studentSubjects.filter(
          (ss) =>
            ss.studentId === st.id &&
            ss.finalGrade !== null &&
            ss.finalGrade !== undefined
        );
        return grades.length
          ? (
              grades.reduce((acc, g) => acc + Number(g.finalGrade), 0) /
              grades.length
            ).toFixed(1)
          : "-";
      })(),
    }));

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      {/* ==================== BANNER ==================== */}
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">Semester {semester}</span>
          <p>{directorData?.major?.majorName || "Major"} · Enrolled Students</p>
        </div>

        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      {/* ==================== STUDENTS TABLE ==================== */}
      <div className="teacher-section-header">
        <h3>Enrolled Students</h3>
        <button
          type="button"
          className="block-secondary-btn"
          onClick={() => {
            const rows = semesterStudents.map((st) => [
              st.name,
              st.subjectsCount,
              st.average,
              st.average !== "-" && Number(st.average) < 70
                ? "At Risk"
                : "Passing",
            ]);
            exportToCsv(
              `semester_${semester}_students_report.csv`,
              ["Student", "Enrolled Subjects", "Average", "Status"],
              rows
            );
          }}
        >
          Export Report CSV
        </button>
      </div>

      <div className="subjects-table-container">
        <table className="subjects-grades-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Enrolled Subjects</th>
              <th>Average</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {semesterStudents.map((st) => (
              <tr key={st.id}>
                <td className="subjects-grade-name">{st.name}</td>
                <td>{st.subjectsCount}</td>
                <td className="subjects-grade-final">
                  <span className="subjects-grade-pill">{st.average}</span>
                </td>
                <td style={{ textAlign: "right" }}>
                  <button
                    type="button"
                    className="teacher-save-btn"
                    onClick={() => navigate(`/director/students/${st.id}`)}
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default DirectorSemesterStudents;
