import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCalendarAlt, FaLayerGroup } from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateDirector,
  DeleteDirector,
  DeleteMajor,
  DeleteTeacher,
  GetDirectors,
  GetMajor,
  GetRoles,
  GetStudents,
  GetSubjectMajors,
  GetUsers,
  UpdateDirector,
  UpdateMajor,
  UpdateUser,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjects.css";
import "../../styles/subjectDetail.css";

function getInitials(firstName, lastName) {
  return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "D";
}

function AdminMajorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { confirmAction, showToast } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [major, setMajor] = useState(null);
  const [majorName, setMajorName] = useState("");
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [subjectMajors, setSubjectMajors] = useState([]);
  const [students, setStudents] = useState([]);
  const [customSemesters, setCustomSemesters] = useState([]);
  const [newSemesterInput, setNewSemesterInput] = useState("1");

  const [selectedDirectorUserId, setSelectedDirectorUserId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [savingMajor, setSavingMajor] = useState(false);

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  const loadMajorDetail = useCallback(async () => {
    try {
      const [mRes, uRes, rRes, dRes, smRes, stRes] = await Promise.all([
        GetMajor(id),
        GetUsers(),
        GetRoles(),
        GetDirectors(),
        GetSubjectMajors(),
        GetStudents(),
      ]);

      setMajor(mRes.data);
      setMajorName(mRes.data?.majorName || "");
      setUsers(uRes.data || []);
      setRoles(rRes.data || []);
      setDirectors(dRes.data || []);
      setSubjectMajors(
        (smRes.data || []).filter((sm) => sm.majorId === Number(id))
      );
      setStudents((stRes.data || []).filter((st) => st.majorId === Number(id)));

      const currentDir = (dRes.data || []).find((d) => d.majorId === Number(id));
      setSelectedDirectorUserId(currentDir ? String(currentDir.id) : "");
    } catch (err) {
      console.error("Error fetching major detail:", err);
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;
    let active = true;

    const init = async () => {
      if (active) {
        await loadMajorDetail();
      }
    };

    init();
    return () => {
      active = false;
    };
  }, [id, loadMajorDetail]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const handleUpdateMajor = async (e) => {
    e.preventDefault();
    if (!majorName.trim()) return;
    setSavingMajor(true);
    setErrorMsg("");

    try {
      const res = await UpdateMajor(id, { majorName: majorName.trim() });
      setMajor((prev) => ({ ...prev, ...res.data }));
    } catch (err) {
      console.error("Error updating major:", err);
      setErrorMsg(err.message || "Error updating major");
    } finally {
      setSavingMajor(false);
    }
  };

  const handleAssignDirector = async (e) => {
    e.preventDefault();
    if (!selectedDirectorUserId) return;
    setErrorMsg("");

    try {
      const uid = Number(selectedDirectorUserId);
      const directorRole = roles.find(
        (r) => r.role?.toLowerCase() === "director"
      );
      const targetUser = users.find((u) => u.id === uid);
      if (directorRole && targetUser && targetUser.roleId !== directorRole.id) {
        await UpdateUser(uid, { roleId: directorRole.id });
      }

      const existingDir = directors.find((d) => d.id === uid);
      if (currentDirector && currentDirector.id !== uid) {
        await DeleteDirector(currentDirector.id);
      }

      if (existingDir) {
        await UpdateDirector(uid, { majorId: Number(id) });
      } else {
        await CreateDirector({ id: uid, majorId: Number(id) });
      }

      await DeleteTeacher(uid).catch(() => {});
      await loadMajorDetail();
      showToast("Director assigned to major.");
    } catch (err) {
      console.error("Error assigning director:", err);
      setErrorMsg(err.message || "Error assigning director");
    }
  };

  const handleUnassignDirector = async () => {
    if (!currentDirector?.id) return;
    const confirmed = await confirmAction(
      "Remove the currently assigned director from this major?"
    );
    if (!confirmed) return;
    try {
      await DeleteDirector(currentDirector.id);
      await loadMajorDetail();
      showToast("Director removed from major.");
    } catch (err) {
      console.error("Error removing director:", err);
      showToast(err.message || "Error removing director.", "error");
    }
  };

  const handleCreateSemester = (e) => {
    e.preventDefault();
    const sem = Number(newSemesterInput);
    if (!sem || sem < 1) return;
    if (!customSemesters.includes(sem)) {
      setCustomSemesters((prev) => [...prev, sem]);
    }
    navigate(`/admin/majors/${id}/semesters/${sem}`);
  };

  const handleDeleteMajor = async () => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this major?"
    );
    if (!confirmed) return;
    try {
      await DeleteMajor(id);
      showToast("Major deleted.");
      navigate("/admin/majors");
    } catch (err) {
      console.error("Error deleting major:", err);
      setErrorMsg(
        err.message || "Cannot delete major while it has dependencies."
      );
    }
  };

  const candidateUsers = users.filter((u) => {
    const role = u.role?.role?.toLowerCase();
    return role === "director" || role === "teacher" || role === "admin";
  });

  const currentDirector = directors.find((d) => d.majorId === Number(id));
  const currentDirectorUser =
    currentDirector?.user || users.find((u) => u.id === currentDirector?.id);

  const semesterNumbers = [
    ...new Set([
      ...subjectMajors.map((sm) => sm.semester || 1),
      ...students.map((st) => st.semester).filter(Boolean),
      ...customSemesters,
    ]),
  ].sort((a, b) => a - b);

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">{major?.majorName || "Major"}</h2>
          </div>
          <p className="director-banner-subtitle">
            {currentDirectorUser
              ? `Director: ${currentDirectorUser.firstName} ${currentDirectorUser.lastName}`
              : "No director assigned"}
          </p>
        </div>
        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {errorMsg && (
        <div className="subject-info-card">
          <p style={{ color: "#b91c1c", fontSize: "0.9rem", fontWeight: 600 }}>
            {errorMsg}
          </p>
        </div>
      )}

      {/* ==================== 2-COLUMN ADMIN WORKSPACE ==================== */}
      <div className="director-subject-grid">
        {/* LEFT: MAJOR SETTINGS */}
        <div className="director-subject-col">
          <div className="subject-info-card">
            <h3>Major Settings</h3>
            <form className="teacher-inline-form" onSubmit={handleUpdateMajor}>
              <div className="teacher-form-field">
                <label>Major Name</label>
                <input
                  type="text"
                  value={majorName}
                  onChange={(e) => setMajorName(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="subject-open-btn"
                disabled={savingMajor}
              >
                {savingMajor ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: ASSIGNED DIRECTOR */}
        <div className="director-subject-col">
          <div className="subject-info-card">
            <h3>Assigned Director</h3>
            {currentDirectorUser && (
              <div
                className="teacher-student-cell"
                style={{
                  padding: "12px 14px",
                  borderRadius: "10px",
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                }}
              >
                <span className="teacher-student-avatar">
                  {getInitials(
                    currentDirectorUser.firstName,
                    currentDirectorUser.lastName
                  )}
                </span>
                <div>
                  <div className="subject-task-title">
                    {currentDirectorUser.firstName}{" "}
                    {currentDirectorUser.lastName}
                  </div>
                  <div className="teacher-student-meta">
                    {currentDirectorUser.email}
                  </div>
                </div>
                <button
                  type="button"
                  className="director-danger-btn"
                  style={{ marginLeft: "auto" }}
                  onClick={handleUnassignDirector}
                >
                  Unassign
                </button>
              </div>
            )}
            <form
              className="director-inline-bar"
              onSubmit={handleAssignDirector}
            >
              <select
                className="director-select"
                value={selectedDirectorUserId}
                onChange={(e) => setSelectedDirectorUserId(e.target.value)}
                required
              >
                <option value="">Select user as director...</option>
                {candidateUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.firstName} {u.lastName} ({u.role?.role})
                  </option>
                ))}
              </select>
              <button type="submit" className="subject-open-btn">
                Save Director
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ==================== CREATE SEMESTER ==================== */}
      <div className="subject-info-card">
        <h3>Create Semester</h3>
        <form className="director-inline-bar" onSubmit={handleCreateSemester}>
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
            Create & Open Semester
          </button>
        </form>
      </div>

      {/* ==================== SEMESTERS CARDS ==================== */}
      <div className="subject-assignments-section">
        <h3>Semesters in {major?.majorName || "Major"}</h3>

        {semesterNumbers.length > 0 ? (
          <div className="subjects-grid">
            {semesterNumbers.map((sem) => {
              const semSubjectsCount = subjectMajors.filter(
                (sm) => (sm.semester || 1) === sem
              ).length;
              const semStudentsCount = students.filter(
                (st) => st.semester === sem
              ).length;

              return (
                <div
                  key={sem}
                  className="subject-card"
                  onClick={() => navigate(`/admin/majors/${id}/semesters/${sem}`)}
                >
                  <div
                    className="subject-card-cover"
                    style={{
                      background:
                        "linear-gradient(135deg, #3b82f6dd, #6366f188)",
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
                    </div>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "#64748b",
                        lineHeight: 1.45,
                      }}
                    >
                      {semSubjectsCount}{" "}
                      {semSubjectsCount === 1 ? "subject" : "subjects"} ·{" "}
                      {semStudentsCount}{" "}
                      {semStudentsCount === 1 ? "student" : "students"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="subject-empty-state">
            No semesters created for this major yet.
          </div>
        )}
      </div>

      {/* ==================== MAJOR SCHEDULES CARD ==================== */}
      <div className="teacher-section-cards">
        <div
          className="teacher-section-card"
          onClick={() => navigate(`/admin/majors/${id}/schedules`)}
        >
          <span
            className="teacher-section-card-icon"
            style={{ color: "#3b82f6" }}
          >
            <FaCalendarAlt />
          </span>
          <div className="teacher-section-card-body">
            <h3>Major Schedules</h3>
            <p>
              Create and manage weekly class schedules across all semesters of{" "}
              {major?.majorName || "this major"}.
            </p>
          </div>
          <div className="teacher-section-card-footer">
            <span>Schedule panel</span>
            <span>Open</span>
          </div>
        </div>
      </div>

      {/* ==================== DELETE MAJOR ==================== */}
      <div className="subject-info-card">
        <div className="teacher-section-header">
          <div>
            <h3>Delete Major</h3>
            <p className="teacher-student-meta">
              Permanently remove this major if it has no active dependencies.
            </p>
          </div>
          <button
            type="button"
            className="director-danger-btn"
            onClick={handleDeleteMajor}
          >
            Delete Major
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminMajorDetail;
