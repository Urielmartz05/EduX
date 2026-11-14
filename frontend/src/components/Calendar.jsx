function Calendar({days, hours, events, daysPositions, hoursPositions}) {

    return (
        <>
            <div className="calendar">
            <div className="calendar-header">
              <h2>Calendar</h2>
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
              {events.map((event, index) => (
                <div
                  key={index}
                  className="calendar-event"
                  style={{
                    gridColumn: daysPositions[event.day],
                    gridRow: `${hoursPositions[event.startTime]} / ${hoursPositions[event.finishTime]}`,
                    backgroundColor: `${event.color}26`,
                    borderLeft: `5px solid ${event.color}`,
                  }}
                >
                  <div className="calendar-event-content">
                    <p>{event.title}</p>
                    <p>{event.id}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
    )
}

export default Calendar;