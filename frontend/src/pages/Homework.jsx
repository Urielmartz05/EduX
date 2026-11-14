import { useNavigate } from "react-router-dom";
import Calendar from "../components/Calendar.jsx";

import "../styles/homework.css";

function Homework() {
  const navigate = useNavigate();
  /* =========================================================
     SAMPLE DATA (PENDING HOMEWORK)
     ========================================================= */
  const homeworks = [
    {
      id: 1,
      title: "Linear Algebra Problem Set #4",
      subject: "Math Class",
      dueDate: "Tomorrow, 11:59 PM",
      color: "#FF5733",
    },
    {
      id: 2,
      title: "Newton's Laws Lab Report",
      subject: "Physics",
      dueDate: "Friday, 6:00 PM",
      color: "#33FF57",
    },
    {
      id: 3,
      title: "Stoichiometry Worksheet",
      subject: "Chemistry",
      dueDate: "Monday, 9:00 AM",
      color: "#3357FF",
    },
    {
      id: 4,
      title: "Essay: Modernist Poetry",
      subject: "Literature",
      dueDate: "Next Wednesday, 5:00 PM",
      color: "#FF33A1",
    },
    {
      id: 5,
      title: "Binary Search Tree Implementation",
      subject: "Computer Science",
      dueDate: "Next Friday, 11:59 PM",
      color: "#33FFF5",
    },
  ];

  const homeworkEvents = [
    {
      title: "Linear Algebra Problem Set #4",
      day: "Monday",
      startTime: "9:00 AM",
      finishTime: "9:00 AM",
      color: "#FF5733",
      id: 12344,
    },
    {
      title: "Newton's Laws Lab Report",
      day: "Tuesday",
      startTime: "11:00 AM",
      finishTime: "11:00 AM",
      color: "#33FF57",
      id: 12345,
    },
    {
      title: "Stoichiometry Worksheet",
      day: "Wednesday",
      startTime: "1:00 PM",
      finishTime: "1:00 PM",
      color: "#3357FF",
      id: 12346,
    },
    {
      title: "Essay: Modernist Poetry",
      day: "Thursday",
      startTime: "10:00 AM",
      finishTime: "10:00 AM",
      color: "#FF33A1",
      id: 12347,
    },
    {
      title: "Binary Search Tree Implementation",
      day: "Friday",
      startTime: "2:00 PM",
      finishTime: "2:00 PM",
      color: "#33FFF5",
      id: 12348,
    },
  ];

  const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const hours = [
    "07:00 AM",
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
    "10:00 PM",
    "11:00 PM",
    "12:00 AM",
  ];

  // Map days to CSS Grid columns
  const daysPositions = {
    Monday: 2,
    Tuesday: 3,
    Wednesday: 4,
    Thursday: 5,
    Friday: 6,
  };

  // Map hours to CSS Grid rows
  const hoursPositions = {
    "07:00 AM": 2,
    "8:00 AM": 3,
    "9:00 AM": 4,
    "10:00 AM": 5,
    "11:00 AM": 6,
    "12:00 PM": 7,
    "1:00 PM": 8,
    "2:00 PM": 9,
    "3:00 PM": 10,
    "4:00 PM": 11,
    "5:00 PM": 12,
    "6:00 PM": 13,
    "7:00 PM": 14,
    "8:00 PM": 15,
    "9:00 PM": 16,
    "10:00 PM": 17,
    "11:00 PM": 18,
    "12:00 AM": 19,
  };

  return (
    <>
      {/* ==================== BANNER SECTION ==================== */}
      <div className="homework-banner">
            <div className="homework-banner-data">
              <h2 id="homework-title">Homework</h2>
              <p>Keep track of your pending assignments and due dates.</p>
            </div>
          </div>

          {/* ==================== HOMEWORK TABLE ==================== */}
          <div className="homework-table-container">
            <table className="homework-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Subject</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {homeworks.map((task) => (
                  <tr key={task.id}>
                    <td className="homework-task-title">{task.title}</td>
                    <td>{task.subject}</td>
                    <td className="homework-due-date">{task.dueDate}</td>
                    <td>
                      <span className="homework-status">Pending</span>
                    </td>
                    <td className="homework-action-cell">
                      <button
                        type="button"
                        className="homework-open-btn"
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

          {/* ==================== HOMEWORK CALENDAR ==================== */}
          <details className="homework-details">
            <summary>Weekly Calendar</summary>
            <div className="homework-calendar-wrapper">
              <Calendar
                days={days}
                hours={hours}
                events={homeworkEvents}
                daysPositions={daysPositions}
                hoursPositions={hoursPositions}
              />
            </div>
          </details>
    </>
  );
}

export default Homework;
