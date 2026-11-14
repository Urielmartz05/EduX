import Calendar from "../components/Calendar.jsx";

import "../styles/dashboard.css";

function Dashboard() {
  /* =========================================================
     CALENDAR CONFIGURATION DATA
     ========================================================= */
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
  };

  /* =========================================================
     SAMPLE DATA (EVENTS, KPIs & USER)
     ========================================================= */
  const events = [
    {
      title: "Math Class",
      day: "Monday",
      startTime: "9:00 AM",
      finishTime: "11:00 AM",
      color: "#FF5733",
      id: 12344,
    },
    {
      title: "Physics Class",
      day: "Tuesday",
      startTime: "11:00 AM",
      finishTime: "12:00 PM",
      color: "#33FF57",
      id: 12345,
    },
    {
      title: "Chemistry Class",
      day: "Wednesday",
      startTime: "1:00 PM",
      finishTime: "2:00 PM",
      color: "#3357FF",
      id: 12346,
    },
    {
      title: "Biology Class",
      day: "Thursday",
      startTime: "10:00 AM",
      finishTime: "11:00 AM",
      color: "#FF33A1",
      id: 12347,
    },
    {
      title: "Computer Science Class",
      day: "Friday",
      startTime: "2:00 PM",
      finishTime: "3:00 PM",
      color: "#A133FF",
      id: 12348,
    },
    {
      title: "History Class",
      day: "Monday",
      startTime: "3:00 PM",
      finishTime: "4:00 PM",
      color: "#FFA133",
      id: 12349,
    },
  ];

  const kpis = {
    gpa: {
      value: 3.8,
      label: "GPA",
    },

    upcomingTasks: {
      value: 5,
      label: "Upcoming Tasks",
    },

    completedTasks: {
      value: 10,
      label: "Completed Tasks",
    },

    absences: {
      value: 2,
      label: "Absences",
    },
  };

  const user = {
    Name: "John Doe",
    Semester: "Fall 2023",
    Career: "Computer Science",
    Id: 12345532,
  };

  return (
    <>
      {/* ==================== WELCOME SECTION (BRIEF) ==================== */}
      <div className="brief-content">
            <div className="brief-content-data">
              <span id="welcome-message">Welcome Back!</span>

              <div
                className="user-info"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                {Object.entries(user).map(([key, value], index) => (
                  <p key={index}>
                    <span style={{ fontWeight: "bold" }}>{key}: </span>
                    {value}
                  </p>
                ))}
              </div>
            </div>

            <div className="brief-content-image">
              <div className="welcome-image">
                <img
                  src="https://logos-world.net/wp-content/uploads/2023/09/University-of-Houston-Logo.png"
                  alt="Welcome"
                />
              </div>
            </div>
          </div>

          {/* ==================== KPIs SECTION ==================== */}
          <div
            className="kpis"
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: `repeat(${Object.keys(kpis).length}, 1fr)`,
              gap: "20px",
            }}
          >
            {Object.values(kpis).map((kpi, index) => (
              <div key={index} className="kpi">
                <h3>{kpi.value}</h3>
                <p>{kpi.label}</p>
              </div>
            ))}
          </div>

          {/* ==================== CALENDAR SECTION ==================== */}
          <Calendar
            days={days}
            hours={hours}
            events={events}
            daysPositions={daysPositions}
            hoursPositions={hoursPositions}
          />
    </>
  );
}

export default Dashboard;
