import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "../../context/UIContext.jsx";
import {
  GetAttendances,
  GetStudentSubjects,
  GetStudents,
  GetSubjects,
  SaveAttendance,
} from "../../services/TeacherService.js";
import { exportToCsv } from "../../utils/exportCsv.js";
import BannerSvg from "../../components/BannerSvg.jsx";
import "../../styles/subjectDetail.css";

function TeacherSubjectAttendance() {
  const { id } = useParams();
  const { showToast } = useUI();

  const [subject, setSubject] = useState(null);
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [selectedDate, setSelectedDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [savingStudentId, setSavingStudentId] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchAttendanceData = async () => {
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
      }
    };

    fetchAttendanceData();
  }, [id]);

  const handleMarkAttendance = async (studentId, status) => {
    setSavingStudentId(studentId);
    try {
      const res = await SaveAttendance({
        studentId,
        subjectId: Number(id),
        date: selectedDate,
        status,
      });

      setAttendances((prev) => {
        const idx = prev.findIndex(
          (a) =>
            a.studentId === studentId &&
            a.subjectId === Number(id) &&
            a.date === selectedDate
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = res.data;
          return next;
        }
        return [res.data, ...prev];
      });
      showToast(`Attendance marked as ${status}.`);
    } catch (err) {
      console.error("Error saving attendance:", err);
      showToast(err.message || "Error saving attendance.", "error");
    } finally {
      setSavingStudentId(null);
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

  return (
    <>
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
          <p className="director-banner-subtitle">
            Record daily attendance and track student attendance rates
          </p>
        </div>

        <BannerSvg variant="detail" className="subject-detail-banner-svg" />
      </div>

      <div className="subject-info-card">
        <div className="teacher-section-header">
          <div className="director-inline-bar">
            <label
              htmlFor="attendance-date"
              style={{ fontWeight: 600, fontSize: "0.9rem", color: "#475569" }}
            >
              Session Date:
            </label>
            <input
              id="attendance-date"
              type="date"
              className="director-input"
              style={{ width: "auto" }}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="block-secondary-btn"
            onClick={handleExportCsv}
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="subject-table-container">
        {enrollments.length > 0 ? (
          <table className="subject-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Rate</th>
                <th>Status ({selectedDate})</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((en) => {
                const st = students.find((s) => s.id === en.studentId);
                const name = st?.user
                  ? `${st.user.firstName} ${st.user.lastName}`
                  : `Student #${en.studentId}`;
                const initials =
                  `${st?.user?.firstName?.[0] || ""}${
                    st?.user?.lastName?.[0] || ""
                  }`.toUpperCase() || "ST";
                const stats = getStudentStats(en.studentId);

                return (
                  <tr key={en.id}>
                    <td>
                      <div className="teacher-student-cell">
                        <span className="teacher-student-avatar">
                          {initials}
                        </span>
                        <span className="subject-task-title">{name}</span>
                      </div>
                    </td>
                    <td>
                      {stats.total > 0
                        ? `${stats.rate}% (${stats.attended}/${stats.total})`
                        : "-"}
                    </td>
                    <td>
                      <span
                        className={`teacher-status-pill ${
                          stats.currentStatus === "present"
                            ? "is-passing"
                            : stats.currentStatus === "absent"
                            ? "is-risk"
                            : "is-progress"
                        }`}
                      >
                        {stats.currentStatus || "Unmarked"}
                      </span>
                    </td>
                    <td className="subject-task-action">
                      <div className="director-inline-bar director-inline-end">
                        <button
                          type="button"
                          className="subject-open-btn"
                          disabled={savingStudentId === en.studentId}
                          onClick={() =>
                            handleMarkAttendance(en.studentId, "present")
                          }
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          className="block-secondary-btn"
                          disabled={savingStudentId === en.studentId}
                          onClick={() =>
                            handleMarkAttendance(en.studentId, "late")
                          }
                        >
                          Late
                        </button>
                        <button
                          type="button"
                          className="director-danger-btn"
                          disabled={savingStudentId === en.studentId}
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
            No students enrolled in this subject yet.
          </div>
        )}
      </div>
    </>
  );
}

export default TeacherSubjectAttendance;
