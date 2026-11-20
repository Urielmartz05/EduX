import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CreateDirector,
  CreateStudent,
  CreateTeacher,
  CreateUser,
  GetMajors,
  GetRoles,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function AdminUserCreate() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState([]);
  const [majors, setMajors] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    roleId: "",
    majorId: "",
    semester: "1",
  });

  useEffect(() => {
    const fetchFormOptions = async () => {
      try {
        const [rolesRes, majorsRes] = await Promise.all([
          GetRoles(),
          GetMajors(),
        ]);
        const fetchedRoles = rolesRes.data || [];
        const fetchedMajors = majorsRes.data || [];

        setRoles(fetchedRoles);
        setMajors(fetchedMajors);
        setForm((prev) => ({
          ...prev,
          roleId: fetchedRoles[0]?.id ? String(fetchedRoles[0].id) : "",
          majorId: fetchedMajors[0]?.id ? String(fetchedMajors[0].id) : "",
        }));
      } catch (err) {
        console.error("Error fetching roles/majors:", err);
      }
    };

    fetchFormOptions();
  }, []);

  const selectedRoleName =
    roles.find((r) => r.id === Number(form.roleId))?.role?.toLowerCase() || "";

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const userRes = await CreateUser({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        roleId: Number(form.roleId),
      });

      const createdUser = userRes.data;
      if (selectedRoleName === "student") {
        await CreateStudent({
          id: createdUser.id,
          majorId: form.majorId ? Number(form.majorId) : null,
          semester: Number(form.semester) || 1,
        });
      } else if (selectedRoleName === "teacher") {
        await CreateTeacher({ id: createdUser.id });
      } else if (selectedRoleName === "director") {
        if (!form.majorId) {
          setError("Director requires a Major assignment.");
          setSubmitting(false);
          return;
        }
        await CreateDirector({
          id: createdUser.id,
          majorId: Number(form.majorId),
        });
      }

      navigate(`/admin/users/role/${selectedRoleName}`);
    } catch (err) {
      console.error("Error creating user:", err);
      setError(err.message || "Error creating user");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">Create New User</h2>
          </div>
          <p className="director-banner-subtitle">
            Register a new platform account and assign its role profile
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="subject-info-card">
        <h3>Account Details</h3>
        {error && (
          <p style={{ color: "#b91c1c", fontSize: "0.88rem", fontWeight: 600 }}>
            {error}
          </p>
        )}
        <form className="teacher-inline-form" onSubmit={handleCreateUser}>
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
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
                required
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

            {(selectedRoleName === "student" ||
              selectedRoleName === "director") && (
              <div
                className="teacher-form-field"
                style={{ minWidth: "220px", flex: 1 }}
              >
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
            disabled={submitting}
          >
            {submitting ? "Creating..." : "Create User"}
          </button>
        </form>
      </div>
    </>
  );
}

export default AdminUserCreate;
