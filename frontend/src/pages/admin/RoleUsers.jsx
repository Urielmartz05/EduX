import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useUI } from "../../context/UIContext.jsx";
import {
  DeleteUser,
  GetDirectors,
  GetMajors,
  GetStudents,
  GetUsers,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function getInitials(firstName, lastName) {
  return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "U";
}

function AdminRoleUsers() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { confirmAction, showToast } = useUI();

  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [majors, setMajors] = useState([]);
  const [selectedMajorId, setSelectedMajorId] = useState("all");
  const [selectedSemester, setSelectedSemester] = useState("all");

  useEffect(() => {
    const fetchRoleUsers = async () => {
      try {
        const [usersRes, studRes, dirRes, majRes] = await Promise.all([
          GetUsers(),
          GetStudents(),
          GetDirectors(),
          GetMajors(),
        ]);

        setUsers(usersRes.data || []);
        setStudents(studRes.data || []);
        setDirectors(dirRes.data || []);
        setMajors(majRes.data || []);
      } catch (err) {
        console.error("Error fetching role users:", err);
      }
    };

    fetchRoleUsers();
  }, [role]);

  const handleDeleteUser = async (userId) => {
    if (authUser?.id === userId) {
      showToast("You cannot delete your own active account.", "error");
      return;
    }
    const confirmed = await confirmAction(
      "Are you sure you want to delete this user?"
    );
    if (!confirmed) return;
    try {
      await DeleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      showToast("User deleted.");
    } catch (err) {
      console.error("Error deleting user:", err);
      showToast(err.message || "Error deleting user.", "error");
    }
  };

  const normalizedRole = (role || "").toLowerCase();
  const roleLabel = normalizedRole
    ? `${normalizedRole.charAt(0).toUpperCase()}${normalizedRole.slice(1)}s`
    : "Users";

  const roleUsers = users.filter(
    (u) => u.role?.role?.toLowerCase() === normalizedRole
  );

  const filteredUsers = roleUsers.filter((u) => {
    if (normalizedRole !== "student") return true;
    const st = students.find((s) => s.id === u.id);
    if (
      selectedMajorId !== "all" &&
      st?.majorId !== Number(selectedMajorId)
    ) {
      return false;
    }
    if (
      selectedSemester !== "all" &&
      st?.semester !== Number(selectedSemester)
    ) {
      return false;
    }
    return true;
  });

  const availableSemesters = [
    ...new Set(
      students
        .filter(
          (st) =>
            selectedMajorId === "all" || st.majorId === Number(selectedMajorId)
        )
        .map((st) => st.semester)
        .filter(Boolean)
    ),
  ].sort((a, b) => a - b);

  const getExtraInfo = (u) => {
    if (normalizedRole === "student") {
      const st = students.find((s) => s.id === u.id);
      if (!st) return "-";
      return `${st.major?.majorName || "No major"} · Sem ${st.semester}`;
    }
    if (normalizedRole === "director") {
      const dir = directors.find((d) => d.id === u.id);
      return dir?.major?.majorName || "Major unassigned";
    }
    return "-";
  };

  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">{roleLabel}</h2>
          </div>
          <p className="director-banner-subtitle">
            Manage {roleLabel.toLowerCase()} personal data and accounts
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {normalizedRole === "student" && (
        <div className="subject-info-card">
          <div className="director-inline-bar">
            <div className="teacher-form-field" style={{ flex: 1, minWidth: "200px" }}>
              <label>Major</label>
              <select
                className="director-select"
                value={selectedMajorId}
                onChange={(e) => {
                  setSelectedMajorId(e.target.value);
                  setSelectedSemester("all");
                }}
              >
                <option value="all">All Majors</option>
                {majors.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.majorName}
                  </option>
                ))}
              </select>
            </div>

            <div className="teacher-form-field" style={{ flex: 1, minWidth: "180px" }}>
              <label>Semester</label>
              <select
                className="director-select"
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
              >
                <option value="all">All Semesters</option>
                {availableSemesters.map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="subject-table-container">
        {filteredUsers.length > 0 ? (
          <table className="subject-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Details</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="teacher-student-cell">
                      <span className="teacher-student-avatar">
                        {getInitials(u.firstName, u.lastName)}
                      </span>
                      <span className="subject-task-title">
                        {u.firstName} {u.lastName}
                      </span>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>{getExtraInfo(u)}</td>
                  <td className="subject-task-action">
                    <div
                      className="director-inline-bar"
                      style={{ justifyContent: "flex-end" }}
                    >
                      <button
                        type="button"
                        className="subject-open-btn"
                        onClick={() => navigate(`/admin/users/${u.id}`)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="director-danger-btn"
                        onClick={() => handleDeleteUser(u.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="subject-empty-state">
            No {roleLabel.toLowerCase()} registered for the selected filters.
          </div>
        )}
      </div>
    </>
  );
}

export default AdminRoleUsers;
