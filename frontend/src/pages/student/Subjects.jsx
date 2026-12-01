import { useNavigate } from "react-router-dom";
import { FaBookOpen, FaFileCsv, FaFilePdf } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import { useEffect, useState } from "react";
import { GetStudentData, GetSubjects } from "../../services/StudentService.js";
import { exportToCsv } from "../../utils/exportCsv.js";
import { exportGradeReportPdf } from "../../utils/exportPdf.js";
import BannerSvg from "../../components/BannerSvg.jsx";

import "../../styles/subjects.css";
import "../../styles/subjectDetail.css";

function Subjects() {
  const navigate = useNavigate();
    /* =========================================================
     SAMPLE DATA (ENROLLED SUBJECTS)
     ========================================================= */

  const { user: authUser } = useAuth();
  const [studentData, setStudentData] = useState(null);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {

    if (!authUser?.id) return;

    const fetchStudentData = async () => {
      try {
        const res = await GetStudentData(authUser.id);
        setStudentData(res.data);
        console.log("Fetched student data:", res.data);
      } catch (error) {
        console.error("Error fetching student data:", error);
      }
    };

    fetchStudentData();
  }, [authUser]);


  useEffect(() => {
    if (!studentData?.studentSubjects?.length) return;

    const fetchSubjectsId = async () => {
      try {
        const subjectsId = studentData.studentSubjects.map((ss) => ss.subjectId);
        const response = await Promise.all(subjectsId.map((id) => GetSubjects(id)));
        setSubjects(response.map((res) => res.data));
      } catch (error) {
        console.error("Error fetching subjects:", error);
      }
    };

    fetchSubjectsId();

  }, [studentData]);

  const enrolledSubjects = subjects.map((subject) => ({
    id: subject.id,
    name: subject.subjectName,
    color: subject.color || "#3B82F6",
  }));

  return (
    <>
      {/* ==================== SUBJECTS BANNER ==================== */}
      <div className="subjects-banner">
        <div className="subjects-banner-data">
          <span id="subjects-title">My Subjects</span>
          <p>
            {studentData?.semester
              ? `Semester ${studentData.semester}`
              : "Current Semester"}
          </p>
        </div>

        <BannerSvg variant="subjects" className="subjects-banner-svg" />
      </div>

      {/* ==================== SUBJECT CARDS GRID ==================== */}
      <div className="subjects-grid">
        {enrolledSubjects.map((subject) => (
          <div
            key={subject.id}
            className="subject-card"
            onClick={() => navigate(`/subjects/${subject.id}`)}
            style={{
              "--subject-color": subject.color,
            }}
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
                <circle cx="275" cy="24" r="44" fill="rgba(255,255,255,0.14)" />
                <circle cx="40" cy="96" r="34" fill="rgba(255,255,255,0.1)" />
              </svg>
              <FaBookOpen className="subject-cover-icon" />
            </div>

                <div className="subject-card-body">
                  <div className="subject-card-header">
                    <h3>{subject.name}</h3>
                    <span className="subject-id">#{subject.id}</span>
                  </div>
                  <span className="subject-card-link">Open course →</span>
                </div>
              </div>
            ))}
          </div>
          {/* ==================== SUBJECT GRADES TABLE ==================== */}
          <div className="subjects-grades-section">
            <div className="teacher-section-header">
              <h3>Grades</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <button
                  type="button"
                  className="att-export-btn"
                  disabled={subjects.length === 0}
                  onClick={() => {
                    const rows = subjects.map((subject) => {
                      const grades = studentData?.studentSubjects?.find(
                        (ss) => ss.subjectId === subject.id
                      );
                      return {
                        subjectName: subject.subjectName,
                        partial1: grades?.partial1,
                        partial2: grades?.partial2,
                        partial3: grades?.partial3,
                        finalGrade: grades?.finalGrade,
                      };
                    });
                    exportGradeReportPdf({
                      studentName: authUser
                        ? `${authUser.firstName} ${authUser.lastName}`
                        : "Student",
                      email: authUser?.email || "",
                      major: studentData?.major?.majorName || "Academic Program",
                      semester: studentData?.semester || "",
                      rows,
                    });
                  }}
                >
                  <FaFilePdf style={{ color: "#dc2626" }} />
                  <span>Report Card PDF</span>
                </button>
                <button
                  type="button"
                  className="att-export-btn"
                  disabled={subjects.length === 0}
                  onClick={() => {
                    const rows = subjects.map((subject) => {
                      const grades = studentData?.studentSubjects?.find(
                        (ss) => ss.subjectId === subject.id
                      );
                      return [
                        subject.subjectName,
                        Number(grades?.partial1 ?? 0).toFixed(1),
                        Number(grades?.partial2 ?? 0).toFixed(1),
                        Number(grades?.partial3 ?? 0).toFixed(1),
                        Number(grades?.finalGrade ?? 0).toFixed(1),
                      ];
                    });
                    exportToCsv(
                      "student_grades_report.csv",
                      ["Subject", "Partial 1", "Partial 2", "Partial 3", "Final"],
                      rows
                    );
                  }}
                >
                  <FaFileCsv />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>
            <div className="subjects-table-container">
              <table className="subjects-grades-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Partial 1</th>
                    <th>Partial 2</th>
                    <th>Partial 3</th>
                    <th>Final</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((subject) => {
                    const grades = studentData?.studentSubjects?.find(
                      (ss) => ss.subjectId === subject.id
                    );
                    return (
                      <tr key={subject.id}>
                        <td className="subjects-grade-name">
                          <span
                            className="subject-grade-dot"
                            style={{ backgroundColor: subject.color || "#3b82f6" }}
                          />
                          {subject.subjectName}
                        </td>
                        <td>{Number(grades?.partial1 ?? 0).toFixed(1)}</td>
                        <td>{Number(grades?.partial2 ?? 0).toFixed(1)}</td>
                        <td>{Number(grades?.partial3 ?? 0).toFixed(1)}</td>
                        <td className="subjects-grade-final">
                          <span className="subjects-grade-pill">
                            {Number(grades?.finalGrade ?? 0).toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
    </>
  );
}

export default Subjects;
