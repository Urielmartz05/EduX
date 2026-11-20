import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { GetMajor, GetStudents } from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function getInitials(firstName, lastName) {
  return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "S";
}

function AdminMajorSemesterStudents() {
  const { id, semester } = useParams();
  const navigate = useNavigate();
  const semesterNum = Number(semester);

  const [major, setMajor] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    if (!id || !semester) return;

    const fetchSemesterStudents = async () => {
      try {
        const [mRes, stRes] = await Promise.all([
          GetMajor(id),
          GetStudents(),
        ]);

        setMajor(mRes.data);
        setStudents(
          (stRes.data || []).filter(
            (st) => st.majorId === Number(id) && st.semester === semesterNum
          )
        );
      } catch (err) {
        console.error("Error fetching semester students:", err);
      }
    };

    fetchSemesterStudents();
  }, [id, semester, semesterNum]);

  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {major?.majorName || "Major"} · Semester {semesterNum} · Students
            </h2>
          </div>
          <p className="director-banner-subtitle">
            {students.length} enrolled{" "}
            {students.length === 1 ? "student" : "students"}
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="subject-table-container">
        {students.length > 0 ? (
          <table className="subject-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {students.map((st) => (
                <tr key={st.id}>
                  <td>
                    <div className="teacher-student-cell">
                      <span className="teacher-student-avatar">
                        {getInitials(st.user?.firstName, st.user?.lastName)}
                      </span>
                      <span className="subject-task-title">
                        {st.user
                          ? `${st.user.firstName} ${st.user.lastName}`
                          : `Student #${st.id}`}
                      </span>
                    </div>
                  </td>
                  <td>{st.user?.email || "-"}</td>
                  <td className="subject-task-action">
                    <button
                      type="button"
                      className="subject-open-btn"
                      onClick={() => navigate(`/admin/users/${st.id}`)}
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
            No students enrolled in Semester {semesterNum} yet.
          </div>
        )}
      </div>
    </>
  );
}

export default AdminMajorSemesterStudents;
