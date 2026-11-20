import { useState } from "react";
import "../styles/calendar.css";

function Calendar({ days, hours, events, ShowTime, showSemesterFilter = false }) {
  const [selectedSemester, setSelectedSemester] = useState("all");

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
    "07:00:00": 2,
    "08:00:00": 3,
    "09:00:00": 4,
    "10:00:00": 5,
    "11:00:00": 6,
    "12:00:00": 7,
    "13:00:00": 8,
    "14:00:00": 9,
    "15:00:00": 10,
    "16:00:00": 11,
    "": 12,
  };

  const semesters = [
    ...new Set(
      events
        .map((e) => e.semester)
        .filter((sem) => sem !== undefined && sem !== null)
    ),
  ].sort((a, b) => Number(a) - Number(b));

  const visibleEvents =
    showSemesterFilter && selectedSemester !== "all"
      ? events.filter((e) => Number(e.semester) === Number(selectedSemester))
      : events;

  return (
    <>
      <div className="calendar">
        <div className="calendar-header">
          <div className="calendar-header-top">
            <h2>Calendar</h2>

            {showSemesterFilter && (
              <div className="calendar-semester-filter">
                <button
                  type="button"
                  className={selectedSemester === "all" ? "is-active" : ""}
                  onClick={() => setSelectedSemester("all")}
                >
                  All Semesters
                </button>
                {semesters.map((sem) => (
                  <button
                    key={sem}
                    type="button"
                    className={
                      Number(selectedSemester) === Number(sem) ? "is-active" : ""
                    }
                    onClick={() => setSelectedSemester(sem)}
                  >
                    Sem {sem}
                  </button>
                ))}
              </div>
            )}
          </div>
          <hr />
        </div>

        <div className="calendar-content">
          {/* Days header */}
          <>
            {days.map((day, index) => (
              <div key={index} className="calendar-day">
                <h3>{day}</h3>
              </div>
            ))}
          </>

          {/* Time slots column */}
          <>
            {hours.map((hour, index) => (
              <div key={index} className="calendar-hour">
                <p>{hour}</p>
              </div>
            ))}
          </>

          {/* Events positioned on the grid */}
          {visibleEvents.map((event, index) => {
            const start = event.startTime ? event.startTime.slice(0, 5) : "";
            const finish = event.finishTime ? event.finishTime.slice(0, 5) : "";
            const timeRange =
              start && finish ? `${start} - ${finish}` : event.subject || "";

            return (
              <div
                key={index}
                className="calendar-event"
                style={{
                  gridColumn: daysPositions[event.day],
                  gridRow: `${hoursPositions[event.startTime]} / ${hoursPositions[event.finishTime]}`,
                  backgroundColor: `${event.color}20`,
                  borderLeft: `4px solid ${event.color}`,
                }}
              >
                <div className="calendar-event-content">
                  <p className="calendar-event-title">{event.title}</p>
                  <p className="calendar-event-subject">{event.subject}</p>
                  {timeRange && ShowTime && (
                    <p className="calendar-event-meta">{timeRange}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Calendar;
