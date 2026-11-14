import { useParams, useNavigate } from "react-router-dom";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";

import "../styles/subjectDetail.css";

function SubjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  /* =========================================================
     SAMPLE DATA (SUBJECTS, INFO, ANNOUNCEMENTS & ASSIGNMENTS)
     ========================================================= */
  const subjects = [
    {
      id: 12344,
      name: "Math Class",
      teacher: "Dr. Alan Turing",
      schedule: "Monday 9:00 AM - 11:00 AM",
      room: "Room B-204",
      color: "#FF5733",
      description:
        "Introduction to linear algebra, vector spaces, matrices, determinants, and eigenvalues with practical applications.",
      topics: ["Vector Spaces", "Linear Transformations", "Eigenvalues & Eigenvectors"],
      announcements: [
        { title: "Midterm Review Session", date: "2 days ago", message: "Review slides are now available before next Monday's session." },
        { title: "Office Hours Update", date: "5 days ago", message: "Extra office hours this Thursday from 2:00 PM to 4:00 PM." },
      ],
      assignments: [
        { id: 1, title: "Linear Algebra Problem Set #4", dueDate: "Tomorrow, 11:59 PM", status: "Pending" },
        { id: 6, title: "Eigenvalues Practice Quiz", dueDate: "Next Monday, 9:00 AM", status: "Pending" },
      ],
    },
    {
      id: 12345,
      name: "Physics Class",
      teacher: "Dr. Marie Curie",
      schedule: "Tuesday 11:00 AM - 12:00 PM",
      room: "Lab A-102",
      color: "#33FF57",
      description:
        "Classical mechanics covering kinematics, Newton's laws of motion, work, energy, and momentum conservation.",
      topics: ["Kinematics", "Newton's Laws", "Work & Energy"],
      announcements: [
        { title: "Lab Safety Reminder", date: "Yesterday", message: "Please bring your lab notebook and closed-toe shoes on Friday." },
      ],
      assignments: [
        { id: 2, title: "Newton's Laws Lab Report", dueDate: "Friday, 6:00 PM", status: "Pending" },
      ],
    },
    {
      id: 12346,
      name: "Chemistry Class",
      teacher: "Prof. Dmitri Mendeleev",
      schedule: "Wednesday 1:00 PM - 2:00 PM",
      room: "Lab C-301",
      color: "#3357FF",
      description:
        "Study of atomic structure, periodic trends, chemical bonding, stoichiometry, and reaction equilibrium.",
      topics: ["Periodic Table", "Chemical Bonding", "Stoichiometry"],
      announcements: [
        { title: "No Class Quiz This Week", date: "3 days ago", message: "We will focus on balancing equations during Wednesday's lecture." },
      ],
      assignments: [],
    },
    {
      id: 12347,
      name: "Biology Class",
      teacher: "Dr. Rosalind Franklin",
      schedule: "Thursday 10:00 AM - 11:00 AM",
      room: "Room B-108",
      color: "#FF33A1",
      description:
        "Foundations of cellular biology, genetics, DNA replication, and metabolic processes in living organisms.",
      topics: ["Cell Structure", "Mitosis & Meiosis", "DNA & Genetics"],
      announcements: [
        { title: "Microscope Lab Next Week", date: "2 days ago", message: "Read Chapter 6 before Thursday's practical session." },
      ],
      assignments: [
        { id: 7, title: "Cell Division Worksheet", dueDate: "Thursday, 5:00 PM", status: "Pending" },
      ],
    },
    {
      id: 12348,
      name: "Computer Science Class",
      teacher: "Prof. Grace Hopper",
      schedule: "Friday 2:00 PM - 3:00 PM",
      room: "Computer Lab 2",
      color: "#A133FF",
      description:
        "Core data structures and algorithms, including trees, graphs, recursion, and asymptotic complexity analysis.",
      topics: ["Recursion", "Binary Search Trees", "Sorting Algorithms"],
      announcements: [
        { title: "Project Starter Code", date: "Yesterday", message: "Test cases for the BST assignment have been posted." },
      ],
      assignments: [
        { id: 5, title: "Binary Search Tree Implementation", dueDate: "Next Friday, 11:59 PM", status: "Pending" },
      ],
    },
    {
      id: 12349,
      name: "History Class",
      teacher: "Prof. Herodotus",
      schedule: "Monday 3:00 PM - 4:00 PM",
      room: "Room D-210",
      color: "#FFA133",
      description:
        "Survey of ancient civilizations, cultural exchanges, and primary historical sources across the Mediterranean.",
      topics: ["Ancient Greece", "Roman Republic", "Primary Sources"],
      announcements: [
        { title: "Reading List Updated", date: "4 days ago", message: "Check the new primary source excerpts for next week." },
      ],
      assignments: [],
    },
  ];

  const subject = subjects.find((item) => item.id === Number(id)) || subjects[0];

  return (
    <>
      {/* ==================== SUBJECT BANNER ==================== */}
      <div className="subject-detail-banner">
            <div className="subject-detail-banner-info">
              <div className="subject-detail-heading">
                <h2 id="subject-detail-title">{subject.name}</h2>
              </div>

              <div className="subject-detail-meta">
                <span>
                  <FaChalkboardTeacher /> {subject.teacher}
                </span>
                <span>
                  <FaClock /> {subject.schedule}
                </span>
              </div>
            </div>
          </div>

          {/* ==================== COURSE OVERVIEW & ANNOUNCEMENTS ==================== */}
          <div className="subject-info-grid">
            <div className="subject-info-card">
              <h3>About This Course</h3>
              <p className="subject-description">{subject.description}</p>
            </div>

            <div className="subject-info-card">
              <h3>Announcements</h3>
              <div className="subject-announcements-list">
                {subject.announcements.map((item, index) => (
                  <div key={index} className="subject-announcement-item">
                    <div className="subject-announcement-header">
                      <strong>{item.title}</strong>
                      <span>{item.date}</span>
                    </div>
                    <p>{item.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ==================== SUBJECT ASSIGNMENTS TABLE ==================== */}
          <div className="subject-assignments-section">
            <h3>Assignments</h3>

            {subject.assignments.length > 0 ? (
              <div className="subject-table-container">
                <table className="subject-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Due Date</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {subject.assignments.map((task, index) => (
                      <tr key={index}>
                        <td className="subject-task-title">{task.title}</td>
                        <td className="subject-task-date">{task.dueDate}</td>
                        <td>
                          <span className="subject-task-status">
                            {task.status}
                          </span>
                        </td>
                        <td className="subject-task-action">
                          <button
                            type="button"
                            className="subject-open-btn"
                            onClick={() => navigate(`/homework/${task.id}`)}
                          >
                            Open
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="subject-empty-state">
                No pending assignments for this subject.
              </div>
            )}
          </div>
    </>
  );
}

export default SubjectDetail;
