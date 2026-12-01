import { useState } from "react";
import "../styles/calendar.css";

function Calendar({
  days,
  hours,
  events,
  ShowTime,
  showTime,
  showSemesterFilter = false,
  showMajorFilter = false,
}) {
  const displayTime = ShowTime ?? showTime ?? true;
  const [selectedMajor, setSelectedMajor] = useState("all");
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

  const resolveRow = (timeStr, fallback) => {
    if (hoursPositions[timeStr]) return hoursPositions[timeStr];
    const hourNum = Number((timeStr || "").slice(0, 2));
    if (Number.isNaN(hourNum)) return fallback;
    if (hourNum < 7) return 2;
    if (hourNum > 16) return 11;
    return hourNum - 5;
  };

  const majors = [
    ...new Set(events.map((e) => e.major).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  const majorFilteredEvents =
    showMajorFilter && selectedMajor !== "all"
      ? events.filter((e) => e.major === selectedMajor)
      : events;

  const semesters = [
    ...new Set(
      majorFilteredEvents
        .map((e) => e.semester)
        .filter((sem) => sem !== undefined && sem !== null)
    ),
  ].sort((a, b) => Number(a) - Number(b));

  const visibleEvents =
    showSemesterFilter && selectedSemester !== "all"
      ? majorFilteredEvents.filter(
          (e) => Number(e.semester) === Number(selectedSemester)
        )
      : majorFilteredEvents;

  return (
    <>
      <div className="calendar">
        <div className="calendar-header">
          <div className="calendar-header-top">
            <h2>Calendar</h2>

            {(showMajorFilter || showSemesterFilter) && (
              <div className="calendar-filters-bar">
                {showMajorFilter && (
                  <select
                    className="calendar-select"
                    value={selectedMajor}
                    onChange={(e) => {
                      setSelectedMajor(e.target.value);
                      setSelectedSemester("all");
                    }}
                  >
                    <option value="all">All Majors</option>
                    {majors.map((majorName) => (
                      <option key={majorName} value={majorName}>
                        {majorName}
                      </option>
                    ))}
                  </select>
                )}

                {showSemesterFilter && (
                  <select
                    className="calendar-select"
                    value={selectedSemester}
                    onChange={(e) => setSelectedSemester(e.target.value)}
                  >
                    <option value="all">All Semesters</option>
                    {semesters.map((sem) => (
                      <option key={sem} value={sem}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                )}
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
          {visibleEvents
            .filter((event) => Boolean(daysPositions[event.day]))
            .map((event, index) => {
              const start = event.startTime ? event.startTime.slice(0, 5) : "";
              const finish = event.finishTime ? event.finishTime.slice(0, 5) : "";
              const timeRange =
                start && finish ? `${start} - ${finish}` : event.subject || "";
              const startRow = Math.min(10, resolveRow(event.startTime, 2));
              const finishRow = Math.min(
                11,
                Math.max(startRow + 1, resolveRow(event.finishTime, startRow + 1))
              );

              return (
                <div
                  key={index}
                  className="calendar-event"
                  style={{
                    gridColumn: daysPositions[event.day],
                    gridRow: `${startRow} / ${finishRow}`,
                    backgroundColor: `${event.color}20`,
                    borderLeft: `4px solid ${event.color}`,
                  }}
                >
                  <div className="calendar-event-content">
                    <p className="calendar-event-title">{event.title}</p>
                    <p className="calendar-event-subject">{event.subject}</p>
                    {timeRange && displayTime && (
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
