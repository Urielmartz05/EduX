import { useNavigate } from "react-router-dom";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";

import "../styles/subjects.css";

function Subjects() {
  const navigate = useNavigate();
  /* =========================================================
     SAMPLE DATA (ENROLLED SUBJECTS)
     ========================================================= */
  const subjects = [
    {
      id: 12344,
      name: "Math Class",
      teacher: "Dr. Alan Turing",
      schedule: "Monday 9:00 AM - 11:00 AM",
      credits: 4,
      pendingTasks: 2,
      color: "#FF5733",
      grades: { partial1: 9.2, partial2: 8.8, partial3: 9.5, final: 9.2 },
    },
    {
      id: 12345,
      name: "Physics Class",
      teacher: "Dr. Marie Curie",
      schedule: "Tuesday 11:00 AM - 12:00 PM",
      credits: 4,
      pendingTasks: 1,
      color: "#33FF57",
      grades: { partial1: 8.5, partial2: 9.0, partial3: 8.7, final: 8.7 },
    },
    {
      id: 12346,
      name: "Chemistry Class",
      teacher: "Prof. Dmitri Mendeleev",
      schedule: "Wednesday 1:00 PM - 2:00 PM",
      credits: 3,
      pendingTasks: 0,
      color: "#3357FF",
      grades: { partial1: 9.0, partial2: 9.4, partial3: 9.2, final: 9.2 },
    },
    {
      id: 12347,
      name: "Biology Class",
      teacher: "Dr. Rosalind Franklin",
      schedule: "Thursday 10:00 AM - 11:00 AM",
      credits: 3,
      pendingTasks: 1,
      color: "#FF33A1",
      grades: { partial1: 8.8, partial2: 8.6, partial3: 9.1, final: 8.8 },
    },
    {
      id: 12348,
      name: "Computer Science Class",
      teacher: "Prof. Grace Hopper",
      schedule: "Friday 2:00 PM - 3:00 PM",
      credits: 5,
      pendingTasks: 1,
      color: "#A133FF",
      grades: { partial1: 9.8, partial2: 9.5, partial3: 10.0, final: 9.8 },
    },
    {
      id: 12349,
      name: "History Class",
      teacher: "Prof. Herodotus",
      schedule: "Monday 3:00 PM - 4:00 PM",
      credits: 3,
      pendingTasks: 0,
      color: "#FFA133",
      grades: { partial1: 8.4, partial2: 8.9, partial3: 9.0, final: 8.8 },
    },
  ];

  return (
    <>
      {/* ==================== SUBJECTS BANNER ==================== */}
      <div className="subjects-banner">
            <div className="subjects-banner-data">
              <span id="subjects-title">My Subjects</span>
              <p>Semester: Fall 2023 • Enrolled Courses: {subjects.length}</p>
            </div>
          </div>

          {/* ==================== SUBJECT CARDS GRID ==================== */}
          <div className="subjects-grid">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className="subject-card"
                onClick={() => navigate(`/subjects/${subject.id}`)}
                style={{
                  borderTop: `4px solid ${subject.color}`,
                  "--subject-color": subject.color,
                }}
              >
                <div className="subject-card-header">
                  <h3>{subject.name}</h3>
                  <span className="subject-id">#{subject.id}</span>
                </div>

                <div className="subject-card-details">
                  <div className="subject-detail-row">
                    <FaChalkboardTeacher className="subject-detail-icon" />
                    <span>{subject.teacher}</span>
                  </div>
                  <div className="subject-detail-row">
                    <FaClock className="subject-detail-icon" />
                    <span>{subject.schedule}</span>
                  </div>
                </div>

                <div className="subject-card-footer">
                  <span
                    className={`subject-tasks ${
                      subject.pendingTasks > 0 ? "has-pending" : ""
                    }`}
                  >
                    {subject.pendingTasks > 0
                      ? `${subject.pendingTasks} pending`
                      : "Up to date"}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {/* ==================== SUBJECT GRADES TABLE ==================== */}
          <div className="subjects-grades-section">
            <h3>Grades</h3>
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
                  {subjects.map((subject) => (
                    <tr key={subject.id}>
                      <td className="subjects-grade-name">{subject.name}</td>
                      <td>{subject.grades.partial1.toFixed(1)}</td>
                      <td>{subject.grades.partial2.toFixed(1)}</td>
                      <td>{subject.grades.partial3.toFixed(1)}</td>
                      <td className="subjects-grade-final">
                        {subject.grades.final.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
    </>
  );
}

export default Subjects;
