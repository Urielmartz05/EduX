import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaChartLine,
  FaCheck,
  FaExclamationTriangle,
  FaFileCsv,
  FaSearch,
  FaUsers,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetDirectorData,
  GetStudentSubjects,
  GetStudents,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import { exportToCsv } from "../../utils/exportCsv.js";
import "../../styles/subjects.css";
import "../../styles/subjectDetail.css";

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
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchSemesterStudents = async () => {
      setLoading(true);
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
      } finally {
        setLoading(false);
      }
    };

    fetchSemesterStudents();
  }, [authUser]);

  /* =========================================================
     3. DERIVED DATA
     ========================================================= */
  const majorId = directorData?.majorId;

  const semesterStudents = useMemo(
    () =>
      students
        .filter(
          (st) =>
            st.majorId === majorId && Number(st.semester) === Number(semester)
        )
        .map((st) => {
          const grades = studentSubjects.filter(
            (ss) =>
              ss.studentId === st.id &&
              ss.finalGrade !== null &&
              ss.finalGrade !== undefined
          );
          const avg = grades.length
            ? (
                grades.reduce((acc, g) => acc + Number(g.finalGrade), 0) /
                grades.length
              ).toFixed(1)
            : "-";
          return {
            id: st.id,
            name: st.user
              ? `${st.user.firstName} ${st.user.lastName}`
              : `Student #${st.id}`,
            email: st.user?.email || "",
            initials: st.user
              ? `${st.user.firstName?.[0] || ""}${
                  st.user.lastName?.[0] || ""
                }`.toUpperCase()
              : "ST",
            subjectsCount: studentSubjects.filter(
              (ss) => ss.studentId === st.id
            ).length,
            average: avg,
            status:
              avg === "-"
                ? "In Progress"
                : Number(avg) >= 70
                ? "Passing"
                : "At Risk",
          };
        }),
    [students, studentSubjects, majorId, semester]
  );

  const summary = useMemo(() => {
    const withAvg = semesterStudents.filter((s) => s.average !== "-");
    const avgVal = withAvg.length
      ? (
          withAvg.reduce((acc, s) => acc + Number(s.average), 0) /
          withAvg.length
        ).toFixed(1)
      : "—";
    return {
      total: semesterStudents.length,
      average: avgVal,
      passing: semesterStudents.filter((s) => s.status === "Passing").length,
      atRisk: semesterStudents.filter((s) => s.status === "At Risk").length,
    };
  }, [semesterStudents]);

  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return semesterStudents;
    return semesterStudents.filter(
      (st) =>
        st.name.toLowerCase().includes(query) ||
        st.email.toLowerCase().includes(query)
    );
  }, [semesterStudents, searchTerm]);

  const handleExportCsv = () => {
    const rows = semesterStudents.map((st) => [
      st.name,
      st.subjectsCount,
      st.average,
      st.status,
    ]);
    exportToCsv(
      `semester_${semester}_students_report.csv`,
      ["Student", "Enrolled Subjects", "Average", "Status"],
      rows
    );
  };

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

      {/* ==================== KPI SUMMARY ==================== */}
      <div className="att-kpi-grid">
        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Students</div>
            <div className="att-kpi-value">{summary.total}</div>
          </div>
          <span className="att-kpi-icon is-unmarked">
            <FaUsers />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Semester Avg</div>
            <div className="att-kpi-value">{summary.average}</div>
          </div>
          <span className="att-kpi-icon is-late">
            <FaChartLine />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Passing</div>
            <div className="att-kpi-value">{summary.passing}</div>
          </div>
          <span className="att-kpi-icon is-present">
            <FaCheck />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">At Risk</div>
            <div className="att-kpi-value">{summary.atRisk}</div>
          </div>
          <span className="att-kpi-icon is-absent">
            <FaExclamationTriangle />
          </span>
        </div>
      </div>

      {/* ==================== TOOLBAR ==================== */}
      <div className="att-toolbar">
        <div className="att-toolbar-left">
          <div className="att-search-wrap">
            <FaSearch className="att-search-icon" />
            <input
              type="text"
              className="att-search-input"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="att-toolbar-right">
          <button
            type="button"
            className="att-export-btn"
            disabled={semesterStudents.length === 0}
            onClick={handleExportCsv}
          >
            <FaFileCsv />
            <span>Export Report CSV</span>
          </button>
        </div>
      </div>

      {/* ==================== STUDENTS TABLE ==================== */}
      {loading ? (
        <div className="ui-loading-state">
          <span className="ui-spinner" />
          <span>Loading semester students...</span>
        </div>
      ) : (
        <div className="subjects-table-container">
          {filteredStudents.length > 0 ? (
            <table className="subjects-grades-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Enrolled Subjects</th>
                  <th>Average</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((st) => (
                  <tr key={st.id}>
                    <td>
                      <div className="teacher-student-cell">
                        <span className="teacher-student-avatar">
                          {st.initials}
                        </span>
                        <div>
                          <div className="subjects-grade-name">{st.name}</div>
                          {st.email && (
                            <div className="teacher-student-meta">
                              {st.email}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>{st.subjectsCount}</td>
                    <td className="subjects-grade-final">
                      <span className="subjects-grade-pill">{st.average}</span>
                    </td>
                    <td>
                      <span
                        className={`teacher-status-pill ${
                          st.status === "Passing"
                            ? "is-passing"
                            : st.status === "At Risk"
                            ? "is-risk"
                            : "is-progress"
                        }`}
                      >
                        {st.status}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        type="button"
                        className="subject-open-btn"
                        onClick={() => navigate(`/director/students/${st.id}`)}
                      >
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="subject-empty-state">
              {semesterStudents.length === 0
                ? "No students enrolled in this semester yet."
                : "No students match your search."}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default DirectorSemesterStudents;
