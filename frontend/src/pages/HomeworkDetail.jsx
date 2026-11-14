import { useParams } from "react-router-dom";
import { FaBook, FaCalendarAlt, FaChalkboardTeacher } from "react-icons/fa";

import "../styles/homeworkDetail.css";

function HomeworkDetail() {
  const { id } = useParams();

  /* =========================================================
     SAMPLE DATA (ASSIGNMENT DETAILS)
     ========================================================= */
  const homeworks = [
    {
      id: 1,
      title: "Linear Algebra Problem Set #4",
      subject: "Math Class",
      teacher: "Dr. Alan Turing",
      dueDate: "Tomorrow, 11:59 PM",
      status: "Pending",
      color: "#FF5733",
      description:
        "Complete exercises 1 through 15 from Chapter 4 on vector spaces and linear transformations. Show all intermediate steps clearly and upload your solution as a single PDF file.",
    },
    {
      id: 2,
      title: "Newton's Laws Lab Report",
      subject: "Physics Class",
      teacher: "Dr. Marie Curie",
      dueDate: "Friday, 6:00 PM",
      status: "Pending",
      color: "#33FF57",
      description:
        "Write a structured lab report covering the friction and acceleration experiments. Include your data tables, error analysis, and conclusions.",
    },
    {
      id: 3,
      title: "Stoichiometry Worksheet",
      subject: "Chemistry Class",
      teacher: "Prof. Dmitri Mendeleev",
      dueDate: "Monday, 9:00 AM",
      status: "Pending",
      color: "#3357FF",
      description:
        "Balance the chemical equations provided in the worksheet and calculate the limiting reagent and theoretical yield for each reaction.",
    },
    {
      id: 4,
      title: "Essay: Modernist Poetry",
      subject: "Literature",
      teacher: "Prof. Virginia Woolf",
      dueDate: "Next Wednesday, 5:00 PM",
      status: "Pending",
      color: "#FF33A1",
      description:
        "Write a 1,000-word analytical essay comparing two modernist poems discussed in class, focusing on imagery and narrative voice.",
    },
    {
      id: 5,
      title: "Binary Search Tree Implementation",
      subject: "Computer Science Class",
      teacher: "Prof. Grace Hopper",
      dueDate: "Next Friday, 11:59 PM",
      status: "Pending",
      color: "#A133FF",
      description:
        "Implement insert, search, delete, and in-order traversal methods for a Binary Search Tree. Submit your source code along with unit tests.",
    },
    {
      id: 6,
      title: "Eigenvalues Practice Quiz",
      subject: "Math Class",
      teacher: "Dr. Alan Turing",
      dueDate: "Next Monday, 9:00 AM",
      status: "Pending",
      color: "#FF5733",
      description:
        "Solve the characteristic polynomial problems and find the corresponding eigenvectors for each 3x3 matrix.",
    },
    {
      id: 7,
      title: "Cell Division Worksheet",
      subject: "Biology Class",
      teacher: "Dr. Rosalind Franklin",
      dueDate: "Thursday, 5:00 PM",
      status: "Pending",
      color: "#FF33A1",
      description:
        "Diagram and label the stages of mitosis and meiosis, highlighting the key differences between both processes.",
    },
  ];

  const task = homeworks.find((item) => item.id === Number(id)) || homeworks[0];

  return (
    <>
      {/* ==================== HOMEWORK DETAIL BANNER ==================== */}
      <div className="homework-detail-banner">
            <div className="homework-detail-banner-info">
              <div className="homework-detail-heading">
                <h2 id="homework-detail-title">{task.title}</h2>
                <span className="homework-detail-badge">{task.status}</span>
              </div>

              <div className="homework-detail-meta">
                <span>
                  <FaBook /> {task.subject}
                </span>
                <span>
                  <FaChalkboardTeacher /> {task.teacher}
                </span>
                <span>
                  <FaCalendarAlt /> Due: {task.dueDate}
                </span>
              </div>
            </div>
          </div>

          {/* ==================== DESCRIPTION & SUBMISSION ==================== */}
          <div className="homework-detail-card">
            <div className="homework-detail-section">
              <h3>Description</h3>
              <p>{task.description}</p>
            </div>

            <div className="homework-detail-divider" />

            <div className="homework-detail-section">
              <h3>Your Submission</h3>
              <div className="homework-submission-box">
                <input type="file" className="homework-file-input" />
                <button type="button" className="homework-submit-btn">
                  Submit Assignment
                </button>
              </div>
            </div>
          </div>
    </>
  );
}

export default HomeworkDetail;
