import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUniversity } from "react-icons/fa";
import {
  CreateMajor,
  GetDirectors,
  GetMajors,
  GetUsers,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";
import "../../styles/subjectDetail.css";

function AdminMajors() {
  const navigate = useNavigate();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [majors, setMajors] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [users, setUsers] = useState([]);
  const [majorName, setMajorName] = useState("");
  const [error, setError] = useState("");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    const fetchMajorsData = async () => {
      try {
        const [majorsRes, dirRes, usersRes] = await Promise.all([
          GetMajors(),
          GetDirectors(),
          GetUsers(),
        ]);

        setMajors(majorsRes.data || []);
        setDirectors(dirRes.data || []);
        setUsers(usersRes.data || []);
      } catch (err) {
        console.error("Error fetching majors:", err);
      }
    };

    fetchMajorsData();
  }, []);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleCreateMajor = async (e) => {
    e.preventDefault();
    setError("");
    if (!majorName.trim()) return;

    try {
      const res = await CreateMajor({ majorName: majorName.trim() });
      setMajors((prev) => [...prev, { ...res.data, subjectMajors: [] }]);
      setMajorName("");
    } catch (err) {
      console.error("Error creating major:", err);
      setError(err.message || "Error creating major");
    }
  };

  const getDirectorLabel = (major) => {
    const dir = directors.find((d) => d.majorId === major.id);
    if (!dir) return "Unassigned";
    const u = dir.user || users.find((user) => user.id === dir.id);
    return u ? `${u.firstName} ${u.lastName}` : `Director #${dir.id}`;
  };

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">Majors Management</span>
          <p>Manage academic majors, assigned directors, and linked subjects</p>
        </div>
        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      <div className="subject-info-card">
        <h3>Create Major</h3>
        {error && (
          <p style={{ color: "#b91c1c", fontSize: "0.88rem", fontWeight: 600 }}>
            {error}
          </p>
        )}
        <form className="director-inline-bar" onSubmit={handleCreateMajor}>
          <input
            type="text"
            className="director-input director-field-grow"
            placeholder="Major name (e.g. Industrial Engineering)"
            value={majorName}
            onChange={(e) => setMajorName(e.target.value)}
            required
          />
          <button type="submit" className="subject-open-btn">
            Create Major
          </button>
        </form>
      </div>

      <div className="subjects-grid">
        {majors.map((major) => (
          <div
            key={major.id}
            className="subject-card"
            onClick={() => navigate(`/admin/majors/${major.id}`)}
          >
            <div
              className="subject-card-cover"
              style={{
                background: "linear-gradient(135deg, #171728dd, #3b82f688)",
              }}
            >
              <svg
                className="subject-card-pattern"
                viewBox="0 0 320 110"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="275" cy="24" r="44" fill="rgba(255,255,255,0.14)" />
                <circle cx="40" cy="96" r="34" fill="rgba(255,255,255,0.1)" />
              </svg>
              <FaUniversity className="subject-cover-icon" />
            </div>

            <div className="subject-card-body">
              <div className="subject-card-header">
                <h3>{major.majorName}</h3>
              </div>
              <p className="director-card-desc">
                Director: {getDirectorLabel(major)} ·{" "}
                {(major.subjectMajors || []).length} subjects
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminMajors;
