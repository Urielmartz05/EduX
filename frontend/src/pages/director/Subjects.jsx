import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLayerGroup } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  GetDirectorData,
  GetStudents,
  GetSubjects,
} from "../../services/DirectorService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";

function DirectorSubjects() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [directorData, setDirectorData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [newSemesterInput, setNewSemesterInput] = useState("1");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!authUser?.id) return;

    const fetchMajorSubjects = async () => {
      try {
        const [dirRes, subsRes, studRes] = await Promise.all([
          GetDirectorData(authUser.id),
          GetSubjects(),
          GetStudents(),
        ]);

        setDirectorData(dirRes.data);
        setSubjects(subsRes.data || []);
        setStudents(studRes.data || []);
      } catch (error) {
        console.error("Error fetching major subjects:", error);
      }
    };

    fetchMajorSubjects();
  }, [authUser]);

  /* =========================================================
     3. DERIVED DATA & HANDLERS
     ========================================================= */
  const majorId = directorData?.majorId;

  const majorSubjectLinks = subjects.flatMap((sub) =>
    (sub.subjectMajors || []).filter((sm) => sm.majorId === majorId)
  );
  const majorStudents = students.filter((st) => st.majorId === majorId);

  const semesterNumbers = [
    ...new Set([
      ...majorSubjectLinks.map((sm) => sm.semester || 1),
      ...majorStudents.map((st) => st.semester).filter(Boolean),
    ]),
  ].sort((a, b) => a - b);

  const handleOpenSemester = (e) => {
    e.preventDefault();
    const sem = Number(newSemesterInput);
    if (!sem || sem < 1) return;
    navigate(`/director/subjects/semester/${sem}`);
  };

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">Major Subjects</span>
          <p>{directorData?.major?.majorName || "Major"} · Select a Semester</p>
        </div>

        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      <div className="subject-info-card">
        <h3>Open / Create Semester</h3>
        <form className="director-inline-bar" onSubmit={handleOpenSemester}>
          <select
            className="director-select"
            value={newSemesterInput}
            onChange={(e) => setNewSemesterInput(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
          <button type="submit" className="subject-open-btn">
            Open Semester
          </button>
        </form>
      </div>

      <div className="subjects-grid">
        {semesterNumbers.map((sem) => {
          const semSubjectsCount = majorSubjectLinks.filter(
            (sm) => (sm.semester || 1) === sem
          ).length;

          return (
            <div
              key={sem}
              className="subject-card"
              onClick={() => navigate(`/director/subjects/semester/${sem}`)}
            >
              <div
                className="subject-card-cover"
                style={{
                  background: "linear-gradient(135deg, #3b82f6dd, #6366f188)",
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
                <FaLayerGroup className="subject-cover-icon" />
              </div>

              <div className="subject-card-body">
                <div className="subject-card-header">
                  <h3>Semester {sem}</h3>
                  <span className="subject-id">
                    {semSubjectsCount}{" "}
                    {semSubjectsCount === 1 ? "subject" : "subjects"}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#64748b",
                    lineHeight: 1.45,
                  }}
                >
                  Create and manage subjects for Semester {sem}.
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default DirectorSubjects;
