import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaCheck,
  FaCheckDouble,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaFileCsv,
  FaFilePdf,
  FaQuestionCircle,
  FaSearch,
  FaTimes,
  FaUsers,
} from "react-icons/fa";
import { useUI } from "../../context/UIContext.jsx";
import {
  GetAttendances,
  GetStudentSubjects,
  GetStudents,
  GetSubjects,
  SaveAttendance,
} from "../../services/TeacherService.js";
import { exportToCsv } from "../../utils/exportCsv.js";
import { exportAttendanceReportPdf } from "../../utils/exportPdf.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function getLocalIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function shiftIsoDate(isoDate, deltaDays) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function TeacherSubjectAttendance() {
  const { id } = useParams();
  const { showToast } = useUI();

  const [subject, setSubject] = useState(null);
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => getLocalIsoDate());
  const [savingStudentId, setSavingStudentId] = useState(null);
  const [markingAll, setMarkingAll] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchAttendanceData = async () => {
      setLoading(true);
      try {
        const [subRes, studRes, ssRes, attRes] = await Promise.all([
          GetSubjects(id),
          GetStudents(),
          GetStudentSubjects(),
          GetAttendances(`subjectId=${id}`),
        ]);

        setSubject(subRes.data);
        setStudents(studRes.data || []);
        setEnrollments(
          (ssRes.data || []).filter((ss) => ss.subjectId === Number(id))
        );
        setAttendances(attRes.data || []);
      } catch (err) {
        console.error("Error fetching attendance data:", err);
        showToast("Could not load attendance data.", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceData();
  }, [id, showToast]);

  const upsertLocalAttendance = (savedRecord) => {
    setAttendances((prev) => {
      const idx = prev.findIndex(
        (a) =>
          a.studentId === savedRecord.studentId &&
          a.subjectId === Number(id) &&
          a.date === savedRecord.date
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = savedRecord;
        return next;
      }
      return [savedRecord, ...prev];
    });
  };

  const handleMarkAttendance = async (studentId, status) => {
    setSavingStudentId(studentId);
    try {
      const res = await SaveAttendance({
        studentId,
        subjectId: Number(id),
        date: selectedDate,
        status,
      });

      upsertLocalAttendance(res.data);
      showToast(`Attendance marked as ${status}.`);
    } catch (err) {
      console.error("Error saving attendance:", err);
      showToast(err.message || "Error saving attendance.", "error");
    } finally {
      setSavingStudentId(null);
    }
  };

  const handleMarkAllPresent = async () => {
    if (enrollments.length === 0) return;
    setMarkingAll(true);
    try {
      const results = await Promise.all(
        enrollments.map((en) =>
          SaveAttendance({
            studentId: en.studentId,
            subjectId: Number(id),
            date: selectedDate,
            status: "present",
          })
        )
      );
      results.forEach((res) => {
        if (res?.data) upsertLocalAttendance(res.data);
      });
      showToast(`Marked ${results.length} students as present.`);
    } catch (err) {
      console.error("Error marking all present:", err);
      showToast("Error marking all students present.", "error");
    } finally {
      setMarkingAll(false);
    }
  };

  const getStudentStats = (studentId) => {
    const records = attendances.filter((a) => a.studentId === studentId);
    const total = records.length;
    const attended = records.filter(
      (a) => a.status === "present" || a.status === "late"
    ).length;
    const rate = total > 0 ? Math.round((attended / total) * 100) : 0;
    const currentDayRecord = records.find((a) => a.date === selectedDate);
    return {
      total,
      attended,
      rate,
      currentStatus: currentDayRecord?.status || "",
    };
  };

  const sessionSummary = useMemo(() => {
    let present = 0;
    let late = 0;
    let absent = 0;
    let unmarked = 0;

    enrollments.forEach((en) => {
      const rec = attendances.find(
        (a) => a.studentId === en.studentId && a.date === selectedDate
      );
      if (!rec) unmarked += 1;
      else if (rec.status === "present") present += 1;
      else if (rec.status === "late") late += 1;
      else if (rec.status === "absent") absent += 1;
      else unmarked += 1;
    });

    const marked = present + late + absent;
    const sessionRate =
      marked > 0 ? Math.round(((present + late) / marked) * 100) : null;

    return { present, late, absent, unmarked, sessionRate };
  }, [enrollments, attendances, selectedDate]);

  const filteredEnrollments = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return enrollments;

    return enrollments.filter((en) => {
      const st = students.find((s) => s.id === en.studentId);
      const name = st?.user
        ? `${st.user.firstName} ${st.user.lastName}`.toLowerCase()
        : `student #${en.studentId}`;
      const email = (st?.user?.email || "").toLowerCase();
      return name.includes(query) || email.includes(query);
    });
  }, [enrollments, students, searchTerm]);

  const handleExportCsv = () => {
    const rows = enrollments.map((en) => {
      const st = students.find((s) => s.id === en.studentId);
      const name = st?.user
        ? `${st.user.firstName} ${st.user.lastName}`
        : `Student #${en.studentId}`;
      const stats = getStudentStats(en.studentId);
      return [
        name,
        selectedDate,
        stats.currentStatus || "unmarked",
        stats.attended,
        stats.total,
        `${stats.rate}%`,
      ];
    });

    exportToCsv(
      `${(subject?.subjectName || "subject").replace(/\s+/g, "_")}_attendance_${selectedDate}.csv`,
      ["Student", "Date", "Status", "Attended", "Total Sessions", "Rate"],
      rows
    );
  };

  const handleExportPdf = () => {
    const rows = enrollments.map((en) => {
      const st = students.find((s) => s.id === en.studentId);
      const name = st?.user
        ? `${st.user.firstName} ${st.user.lastName}`
        : `Student #${en.studentId}`;
      const stats = getStudentStats(en.studentId);
      return {
        name,
        email: st?.user?.email || "",
        status: stats.currentStatus || "unmarked",
        attended: stats.attended,
        total: stats.total,
        rate: stats.rate,
      };
    });

    exportAttendanceReportPdf({
      subjectName: subject?.subjectName || "Subject",
      date: selectedDate,
      summary: sessionSummary,
      rows,
    });
  };

  const todayIso = getLocalIsoDate();

  return (
    <>
      {/* ==================== BANNER ==================== */}
      <div
        className="subject-detail-banner"
        style={
          subject?.color
            ? { borderLeft: `6px solid ${subject.color}` }
            : undefined
        }
      >
        <div className="subject-detail-banner-info">
          <div className="subject-detail-heading">
            <h2 id="subject-detail-title">
              {subject?.subjectName
                ? `${subject.subjectName} · Attendance`
                : "Attendance"}
            </h2>
          </div>

          <div className="subject-detail-meta">
            <span className="subject-meta-pill">
              <FaUsers /> {enrollments.length}{" "}
              {enrollments.length === 1 ? "Student" : "Students"}
            </span>
            {sessionSummary.sessionRate !== null && (
              <span className="subject-meta-pill">
                <FaCheck /> Session Rate: {sessionSummary.sessionRate}%
              </span>
            )}
          </div>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      {/* ==================== SESSION KPI SUMMARY ==================== */}
      <div className="att-kpi-grid">
        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Present</div>
            <div className="att-kpi-value">{sessionSummary.present}</div>
          </div>
          <span className="att-kpi-icon is-present">
            <FaCheck />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Late</div>
            <div className="att-kpi-value">{sessionSummary.late}</div>
          </div>
          <span className="att-kpi-icon is-late">
            <FaClock />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Absent</div>
            <div className="att-kpi-value">{sessionSummary.absent}</div>
          </div>
          <span className="att-kpi-icon is-absent">
            <FaTimes />
          </span>
        </div>

        <div className="att-kpi-card">
          <div>
            <div className="att-kpi-label">Unmarked</div>
            <div className="att-kpi-value">{sessionSummary.unmarked}</div>
          </div>
          <span className="att-kpi-icon is-unmarked">
            <FaQuestionCircle />
          </span>
        </div>
      </div>

      {/* ==================== TOOLBAR ==================== */}
      <div className="att-toolbar">
        <div className="att-toolbar-left">
          <div className="att-date-nav">
            <button
              type="button"
              className="att-date-step"
              aria-label="Previous day"
              onClick={() => setSelectedDate((d) => shiftIsoDate(d, -1))}
            >
              <FaChevronLeft size={12} />
            </button>
            <input
              id="attendance-date"
              type="date"
              className="att-date-input"
              aria-label="Session date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
            <button
              type="button"
              className="att-date-step"
              aria-label="Next day"
              onClick={() => setSelectedDate((d) => shiftIsoDate(d, 1))}
            >
              <FaChevronRight size={12} />
            </button>
          </div>

          {selectedDate !== todayIso && (
            <button
              type="button"
              className="att-today-btn"
              onClick={() => setSelectedDate(todayIso)}
            >
              Today
            </button>
          )}

          <div className="att-search-wrap">
            <FaSearch className="att-search-icon" />
            <input
              type="text"
              className="att-search-input"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="att-toolbar-right">
          <button
            type="button"
            className="att-bulk-btn"
            disabled={markingAll || enrollments.length === 0}
            onClick={handleMarkAllPresent}
          >
            <FaCheckDouble />
            <span>{markingAll ? "Saving..." : "Mark All Present"}</span>
          </button>

          <button
            type="button"
            className="att-export-btn"
            disabled={enrollments.length === 0}
            onClick={handleExportPdf}
          >
            <FaFilePdf style={{ color: "#dc2626" }} />
            <span>Export PDF</span>
          </button>

          <button
            type="button"
            className="att-export-btn"
            disabled={enrollments.length === 0}
            onClick={handleExportCsv}
          >
            <FaFileCsv />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* ==================== ATTENDANCE TABLE ==================== */}
      {loading ? (
        <div className="ui-loading-state">
          <span className="ui-spinner" />
          <span>Loading attendance records...</span>
        </div>
      ) : (
        <div className="subject-table-container">
          {filteredEnrollments.length > 0 ? (
            <table className="subject-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Overall Rate</th>
                  <th style={{ textAlign: "right" }}>
                    Session ({selectedDate})
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredEnrollments.map((en) => {
                  const st = students.find((s) => s.id === en.studentId);
                  const name = st?.user
                    ? `${st.user.firstName} ${st.user.lastName}`
                    : `Student #${en.studentId}`;
                  const email = st?.user?.email || "";
                  const initials =
                    `${st?.user?.firstName?.[0] || ""}${
                      st?.user?.lastName?.[0] || ""
                    }`.toUpperCase() || "ST";
                  const stats = getStudentStats(en.studentId);
                  const rateTone =
                    stats.rate >= 80
                      ? "is-good"
                      : stats.rate >= 60
                      ? "is-mid"
                      : "is-low";
                  const isBusy = savingStudentId === en.studentId || markingAll;

                  return (
                    <tr key={en.id}>
                      <td>
                        <div className="teacher-student-cell">
                          <span className="teacher-student-avatar">
                            {initials}
                          </span>
                          <div>
                            <div className="subject-task-title">{name}</div>
                            {email && (
                              <div className="teacher-student-meta">
                                {email}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      <td>
                        {stats.total > 0 ? (
                          <div className="att-rate-cell">
                            <div className="att-rate-top">
                              <span className={`att-rate-pct ${rateTone}`}>
                                {stats.rate}%
                              </span>
                              <span className="att-rate-count">
                                {stats.attended}/{stats.total}
                              </span>
                            </div>
                            <div className="att-rate-bar">
                              <div
                                className={`att-rate-fill ${rateTone}`}
                                style={{ width: `${stats.rate}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="teacher-student-meta">
                            No records yet
                          </span>
                        )}
                      </td>

                      <td className="subject-task-action">
                        <div
                          className="att-segmented"
                          role="group"
                          aria-label={`Attendance for ${name}`}
                        >
                          <button
                            type="button"
                            className={`att-seg-btn ${
                              stats.currentStatus === "present"
                                ? "is-active-present"
                                : ""
                            }`}
                            disabled={isBusy}
                            onClick={() =>
                              handleMarkAttendance(en.studentId, "present")
                            }
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            className={`att-seg-btn ${
                              stats.currentStatus === "late"
                                ? "is-active-late"
                                : ""
                            }`}
                            disabled={isBusy}
                            onClick={() =>
                              handleMarkAttendance(en.studentId, "late")
                            }
                          >
                            Late
                          </button>
                          <button
                            type="button"
                            className={`att-seg-btn ${
                              stats.currentStatus === "absent"
                                ? "is-active-absent"
                                : ""
                            }`}
                            disabled={isBusy}
                            onClick={() =>
                              handleMarkAttendance(en.studentId, "absent")
                            }
                          >
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="subject-empty-state">
              {enrollments.length === 0
                ? "No students enrolled in this subject yet."
                : "No students match your search."}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default TeacherSubjectAttendance;
