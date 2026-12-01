import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateDirector,
  CreateStudent,
  CreateTeacher,
  DeleteDirector,
  DeleteStudent,
  DeleteTeacher,
  DeleteUser,
  GetDirectors,
  GetMajors,
  GetRoles,
  GetStudents,
  GetTeachers,
  GetUser,
  UpdateDirector,
  UpdateStudent,
  UpdateUser,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function AdminUserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: authUser, updateSessionUser } = useAuth();
  const { confirmAction, showToast } = useUI();

  /* =========================================================
     1. STATE
     ========================================================= */
  const [userRecord, setUserRecord] = useState(null);
  const [roles, setRoles] = useState([]);
  const [majors, setMajors] = useState([]);
  const [existingStudent, setExistingStudent] = useState(null);
  const [existingTeacher, setExistingTeacher] = useState(null);
  const [existingDirector, setExistingDirector] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    roleId: "",
    majorId: "",
    semester: "1",
  });
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchUserDetail = async () => {
      try {
        const [uRes, rolesRes, majorsRes, studRes, teachRes, dirRes] =
          await Promise.all([
            GetUser(id),
            GetRoles(),
            GetMajors(),
            GetStudents(),
            GetTeachers(),
            GetDirectors(),
          ]);

        const u = uRes.data;
        const st = (studRes.data || []).find((s) => s.id === Number(id));
        const tc = (teachRes.data || []).find((t) => t.id === Number(id));
        const dr = (dirRes.data || []).find((d) => d.id === Number(id));

        setUserRecord(u);
        setRoles(rolesRes.data || []);
        setMajors(majorsRes.data || []);
        setExistingStudent(st || null);
        setExistingTeacher(tc || null);
        setExistingDirector(dr || null);

        setForm({
          firstName: u?.firstName || "",
          lastName: u?.lastName || "",
          email: u?.email || "",
          password: "",
          roleId: u?.roleId ? String(u.roleId) : "",
          majorId: String(st?.majorId || dr?.majorId || ""),
          semester: String(st?.semester || 1),
        });
      } catch (err) {
        console.error("Error fetching user detail:", err);
      }
    };

    fetchUserDetail();
  }, [id]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const selectedRoleName =
    roles.find((r) => r.id === Number(form.roleId))?.role?.toLowerCase() || "";

  const handleSaveUser = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    setErrorMsg("");

    if (selectedRoleName === "director" && !form.majorId) {
      setErrorMsg("Director requires a Major assignment.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        roleId: Number(form.roleId),
      };
      if (form.password.trim()) {
        payload.password = form.password.trim();
      }

      const updatedUserRes = await UpdateUser(id, payload);
      setUserRecord(updatedUserRes.data);
      if (authUser?.id === Number(id)) {
        updateSessionUser(updatedUserRes.data);
      }

      if (selectedRoleName !== "student" && existingStudent) {
        await DeleteStudent(id);
        setExistingStudent(null);
      }
      if (selectedRoleName !== "teacher" && existingTeacher) {
        await DeleteTeacher(id);
        setExistingTeacher(null);
      }
      if (selectedRoleName !== "director" && existingDirector) {
        await DeleteDirector(id);
        setExistingDirector(null);
      }

      if (selectedRoleName === "student") {
        const studentBody = {
          majorId: form.majorId ? Number(form.majorId) : null,
          semester: Number(form.semester) || 1,
        };
        if (existingStudent) {
          const stRes = await UpdateStudent(id, studentBody);
          setExistingStudent(stRes.data);
        } else {
          const stRes = await CreateStudent({ id: Number(id), ...studentBody });
          setExistingStudent(stRes.data);
        }
      } else if (selectedRoleName === "teacher") {
        if (!existingTeacher) {
          const tcRes = await CreateTeacher({ id: Number(id) });
          setExistingTeacher(tcRes.data);
        }
      } else if (selectedRoleName === "director") {
        const directorBody = { majorId: Number(form.majorId) };
        if (existingDirector) {
          const drRes = await UpdateDirector(id, directorBody);
          setExistingDirector(drRes.data);
        } else {
          const drRes = await CreateDirector({ id: Number(id), ...directorBody });
          setExistingDirector(drRes.data);
        }
      }

      setForm((prev) => ({ ...prev, password: "" }));
      setStatusMsg("User updated successfully.");
    } catch (err) {
      console.error("Error updating user:", err);
      setErrorMsg(err.message || "Error updating user");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteUser = async () => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this user?"
    );
    if (!confirmed) return;
    try {
      await DeleteUser(id);
      showToast("User deleted.");
      navigate("/admin/users");
    } catch (err) {
      console.error("Error deleting user:", err);
      setErrorMsg(err.message || "Error deleting user");
    }
  };

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {userRecord
                ? `${userRecord.firstName} ${userRecord.lastName}`
                : "Edit User"}
            </h2>
          </div>
          <p className="director-banner-subtitle">
            {userRecord?.email || "Account details and role assignment"}
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="subject-info-card">
        <div className="teacher-section-header">
          <h3>Personal Data & Role</h3>
          <button
            type="button"
            className="director-danger-btn"
            onClick={handleDeleteUser}
          >
            Delete User
          </button>
        </div>

        {statusMsg && (
          <p style={{ color: "#15803d", fontSize: "0.88rem", fontWeight: 600 }}>
            {statusMsg}
          </p>
        )}
        {errorMsg && (
          <p style={{ color: "#b91c1c", fontSize: "0.88rem", fontWeight: 600 }}>
            {errorMsg}
          </p>
        )}

        <form className="teacher-inline-form" onSubmit={handleSaveUser}>
          <div className="director-form-row">
            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>First Name</label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, firstName: e.target.value }))
                }
                required
              />
            </div>

            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Last Name</label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, lastName: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="director-form-row">
            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                required
              />
            </div>

            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>New Password (leave blank to keep current)</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="director-form-row">
            <div className="teacher-form-field" style={{ minWidth: "180px" }}>
              <label>Role</label>
              <select
                className="director-select"
                value={form.roleId}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, roleId: e.target.value }))
                }
                required
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.role}
                  </option>
                ))}
              </select>
            </div>

            {(selectedRoleName === "student" || selectedRoleName === "director") && (
              <div className="teacher-form-field" style={{ flex: 1, minWidth: "220px" }}>
                <label>Major</label>
                <select
                  className="director-select"
                  value={form.majorId}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, majorId: e.target.value }))
                  }
                  required={selectedRoleName === "director"}
                >
                  <option value="">Select Major...</option>
                  {majors.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.majorName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedRoleName === "student" && (
              <div className="teacher-form-field" style={{ width: "120px" }}>
                <label>Semester</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={form.semester}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, semester: e.target.value }))
                  }
                  required
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            className="subject-open-btn"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </>
  );
}

export default AdminUserDetail;
