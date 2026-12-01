import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import {
  CreateSchedule,
  DeleteSchedule,
  GetMajor,
  GetSchedules,
  GetSubjectMajors,
  GetSubjects,
  UpdateSchedule,
} from "../../services/AdminService.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import Calendar from "../../components/Calendar.jsx";
import "../../styles/subjectDetail.css";

function AdminMajorSchedules() {
  const { id, semester: routeSemester } = useParams();
  const { confirmAction, showToast } = useUI();

  /* =========================================================
     1. CALENDAR CONFIGURATION & STATE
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

  const [major, setMajor] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [subjectMajors, setSubjectMajors] = useState([]);

  const [filterSemester, setFilterSemester] = useState(
    routeSemester ? String(routeSemester) : "all"
  );
  const [form, setForm] = useState({
    semester: routeSemester ? String(routeSemester) : "1",
    subjectId: "",
    dayOfWeek: "Monday",
    startTime: "08:00:00",
    finishTime: "10:00:00",
  });

  /* =========================================================
     2. DATA FETCHING
     ========================================================= */
  useEffect(() => {
    if (!id) return;

    const fetchMajorSchedules = async () => {
      try {
        const [majRes, schRes, subRes, smRes] = await Promise.all([
          GetMajor(id),
          GetSchedules(),
          GetSubjects(),
          GetSubjectMajors(),
        ]);

        const majorLinks = (smRes.data || []).filter(
          (sm) => sm.majorId === Number(id)
        );
        const sems = [
          ...new Set(majorLinks.map((sm) => sm.semester || 1)),
        ].sort((a, b) => a - b);
        const initialSem = routeSemester
          ? String(routeSemester)
          : sems[0]
          ? String(sems[0])
          : "1";
        const initialSubId = majorLinks.find(
          (sm) => String(sm.semester || 1) === initialSem
        )?.subjectId;

        setMajor(majRes.data);
        setSchedules(schRes.data || []);
        setSubjects(subRes.data || []);
        setSubjectMajors(majorLinks);

        setForm((prev) => ({
          ...prev,
          semester: initialSem,
          subjectId: initialSubId ? String(initialSubId) : "",
        }));
      } catch (err) {
        console.error("Error fetching major schedules:", err);
      }
    };

    fetchMajorSchedules();
  }, [id, routeSemester]);

  /* =========================================================
     3. HANDLERS & DERIVED DATA
     ========================================================= */
  const majorSemesters = [
    ...new Set(subjectMajors.map((sm) => sm.semester || 1)),
  ].sort((a, b) => a - b);

  const formSubjectIds = subjectMajors
    .filter((sm) => String(sm.semester || 1) === String(form.semester))
    .map((sm) => sm.subjectId);
  const formSubjects = subjects.filter((s) => formSubjectIds.includes(s.id));

  const handleFormSemesterChange = (newSem) => {
    const nextSubId = subjectMajors.find(
      (sm) => String(sm.semester || 1) === String(newSem)
    )?.subjectId;

    setForm((prev) => ({
      ...prev,
      semester: newSem,
      subjectId: nextSubId ? String(nextSubId) : "",
    }));
  };

  const [editingScheduleId, setEditingScheduleId] = useState(null);

  const handleAddSchedule = async (e) => {
    e.preventDefault();
    if (!form.subjectId) return;

    if (form.finishTime <= form.startTime) {
      showToast("Finish time must be after start time.", "error");
      return;
    }

    try {
      if (editingScheduleId) {
        const res = await UpdateSchedule(editingScheduleId, {
          subjectId: Number(form.subjectId),
          dayOfWeek: form.dayOfWeek,
          startTime: form.startTime,
          finishTime: form.finishTime,
        });
        setSchedules((prev) =>
          prev.map((sc) => (sc.id === editingScheduleId ? res.data : sc))
        );
        setEditingScheduleId(null);
        showToast("Schedule block updated.");
      } else {
        const res = await CreateSchedule({
          subjectId: Number(form.subjectId),
          dayOfWeek: form.dayOfWeek,
          startTime: form.startTime,
          finishTime: form.finishTime,
        });
        setSchedules((prev) => [...prev, res.data]);
        showToast("Schedule block added.");
      }
    } catch (err) {
      console.error("Error saving schedule:", err);
      showToast(err.message || "Error saving schedule block.", "error");
    }
  };

  const handleDeleteSchedule = async (scheduleId) => {
    const confirmed = await confirmAction(
      "Are you sure you want to delete this schedule block?"
    );
    if (!confirmed) return;
    try {
      await DeleteSchedule(scheduleId);
      setSchedules((prev) => prev.filter((sc) => sc.id !== scheduleId));
      showToast("Schedule block deleted.");
    } catch (err) {
      console.error("Error deleting schedule:", err);
    }
  };

  const visibleSubjectIds = subjectMajors
    .filter(
      (sm) =>
        filterSemester === "all" ||
        (sm.semester || 1) === Number(filterSemester)
    )
    .map((sm) => sm.subjectId);

  const visibleSchedules = schedules.filter((sc) =>
    visibleSubjectIds.includes(sc.subjectId)
  );

  const calendarEvents = visibleSchedules.map((sc) => {
    const sub = subjects.find((s) => s.id === sc.subjectId);
    const link = subjectMajors.find((sm) => sm.subjectId === sc.subjectId);

    return {
      title: sub?.subjectName || `Subject #${sc.subjectId}`,
      day: sc.dayOfWeek,
      startTime: sc.startTime,
      finishTime: sc.finishTime,
      color: sub?.color || "#3B82F6",
      id: sc.subjectId,
      semester: link?.semester || 1,
    };
  });

  /* =========================================================
     4. RENDER
     ========================================================= */
  return (
    <>
      <div className="subject-detail-banner">
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {major?.majorName || "Major"} · Schedules
            </h2>
          </div>
          <p className="director-banner-subtitle">
            {routeSemester
              ? `Manage weekly schedule blocks for Semester ${routeSemester}`
              : "Manage weekly schedule blocks by semester"}
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== ADD SCHEDULE BY SEMESTER ==================== */}
      <div className="subject-info-card">
        <h3>Add Schedule Block</h3>
        <form className="teacher-inline-form" onSubmit={handleAddSchedule}>
          <div className="director-form-row">
            <div className="teacher-form-field" style={{ minWidth: "150px" }}>
              <label>Semester</label>
              <select
                className="director-select"
                value={form.semester}
                onChange={(e) => handleFormSemesterChange(e.target.value)}
                required
              >
                {(majorSemesters.length > 0
                  ? majorSemesters
                  : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                ).map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>

            <div
              className="teacher-form-field"
              style={{ flex: 1, minWidth: "200px" }}
            >
              <label>Subject</label>
              <select
                className="director-select"
                value={form.subjectId}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subjectId: e.target.value }))
                }
                required
              >
                <option value="">
                  {formSubjects.length > 0
                    ? "Select Subject..."
                    : "No subjects in this semester"}
                </option>
                {formSubjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.subjectName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="director-form-row">
            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Day</label>
              <select
                className="director-select"
                value={form.dayOfWeek}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, dayOfWeek: e.target.value }))
                }
              >
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
              </select>
            </div>

            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Start Time</label>
              <select
                className="director-select"
                value={form.startTime}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, startTime: e.target.value }))
                }
              >
                <option value="07:00:00">07:00 AM</option>
                <option value="08:00:00">08:00 AM</option>
                <option value="09:00:00">09:00 AM</option>
                <option value="10:00:00">10:00 AM</option>
                <option value="11:00:00">11:00 AM</option>
                <option value="12:00:00">12:00 PM</option>
                <option value="13:00:00">01:00 PM</option>
                <option value="14:00:00">02:00 PM</option>
                <option value="15:00:00">03:00 PM</option>
              </select>
            </div>

            <div className="teacher-form-field" style={{ flex: 1 }}>
              <label>Finish Time</label>
              <select
                className="director-select"
                value={form.finishTime}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, finishTime: e.target.value }))
                }
              >
                <option value="08:00:00">08:00 AM</option>
                <option value="09:00:00">09:00 AM</option>
                <option value="10:00:00">10:00 AM</option>
                <option value="11:00:00">11:00 AM</option>
                <option value="12:00:00">12:00 PM</option>
                <option value="13:00:00">01:00 PM</option>
                <option value="14:00:00">02:00 PM</option>
                <option value="15:00:00">03:00 PM</option>
                <option value="16:00:00">04:00 PM</option>
              </select>
            </div>
          </div>

          <div className="block-item-actions">
            <button type="submit" className="subject-open-btn">
              {editingScheduleId ? "Save Changes" : "Add Schedule"}
            </button>
            {editingScheduleId && (
              <button
                type="button"
                className="block-secondary-btn"
                onClick={() => setEditingScheduleId(null)}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ==================== REGISTERED SCHEDULES ==================== */}
      <div className="subject-info-card">
        <div className="teacher-section-header">
          <h3>Registered Schedules</h3>
          <select
            className="director-select"
            style={{ flex: "0 0 auto", minWidth: "160px" }}
            value={filterSemester}
            onChange={(e) => setFilterSemester(e.target.value)}
          >
            <option value="all">All Semesters</option>
            {majorSemesters.map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>

        {visibleSchedules.length > 0 ? (
          <div className="director-embedded-table">
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Semester</th>
                  <th>Day</th>
                  <th>Start</th>
                  <th>Finish</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {visibleSchedules.map((sc) => {
                  const sub = subjects.find((s) => s.id === sc.subjectId);
                  const link = subjectMajors.find(
                    (sm) => sm.subjectId === sc.subjectId
                  );
                  return (
                    <tr key={sc.id}>
                      <td className="subject-task-title">
                        {sub?.subjectName || `Subject #${sc.subjectId}`}
                      </td>
                      <td>Sem {link?.semester || 1}</td>
                      <td>{sc.dayOfWeek}</td>
                      <td>{sc.startTime?.slice(0, 5)}</td>
                      <td>{sc.finishTime?.slice(0, 5)}</td>
                      <td className="subject-task-action">
                        <div className="director-inline-bar director-inline-end">
                          <button
                            type="button"
                            className="block-secondary-btn"
                            onClick={() => {
                              setEditingScheduleId(sc.id);
                              setForm((prev) => ({
                                ...prev,
                                subjectId: String(sc.subjectId),
                                dayOfWeek: sc.dayOfWeek,
                                startTime: sc.startTime,
                                finishTime: sc.finishTime,
                              }));
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="director-danger-btn"
                            onClick={() => handleDeleteSchedule(sc.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="subject-empty-state">
            No schedule blocks registered for this selection.
          </div>
        )}
      </div>

      <Calendar
        days={days}
        hours={hours}
        events={calendarEvents}
        ShowTime={true}
        showSemesterFilter={true}
      />
    </>
  );
}

export default AdminMajorSchedules;
